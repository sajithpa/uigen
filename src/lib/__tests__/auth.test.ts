import { test, expect, vi, beforeEach } from "vitest";

vi.mock("server-only", () => ({}));

const mockCookieStore = {
  get: vi.fn(),
  set: vi.fn(),
  delete: vi.fn(),
};

vi.mock("next/headers", () => ({
  cookies: vi.fn(() => Promise.resolve(mockCookieStore)),
}));

const mockSign = vi.fn().mockResolvedValue("mock-jwt-token");

vi.mock("jose", () => {
  const builder = {
    setProtectedHeader: vi.fn().mockReturnThis(),
    setExpirationTime: vi.fn().mockReturnThis(),
    setIssuedAt: vi.fn().mockReturnThis(),
    sign: mockSign,
  };
  return {
    SignJWT: vi.fn(() => builder),
    jwtVerify: vi.fn(),
  };
});

beforeEach(() => {
  vi.clearAllMocks();
  mockSign.mockResolvedValue("mock-jwt-token");
});

test("createSession sets an httpOnly cookie named auth-token", async () => {
  const { createSession } = await import("@/lib/auth");

  await createSession("user-123", "test@example.com");

  expect(mockCookieStore.set).toHaveBeenCalledOnce();
  const [name, token, options] = mockCookieStore.set.mock.calls[0];

  expect(name).toBe("auth-token");
  expect(token).toBe("mock-jwt-token");
  expect(options.httpOnly).toBe(true);
  expect(options.sameSite).toBe("lax");
  expect(options.path).toBe("/");
});

test("createSession sets cookie expiry to 7 days from now", async () => {
  const { createSession } = await import("@/lib/auth");
  const before = Date.now();

  await createSession("user-123", "test@example.com");

  const options = mockCookieStore.set.mock.calls[0][2];
  const expiresMs = new Date(options.expires).getTime();
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;

  expect(expiresMs).toBeGreaterThanOrEqual(before + sevenDaysMs - 1000);
  expect(expiresMs).toBeLessThanOrEqual(Date.now() + sevenDaysMs + 1000);
});

test("createSession passes userId and email into the JWT payload", async () => {
  const { SignJWT } = await import("jose");
  const { createSession } = await import("@/lib/auth");

  await createSession("user-456", "hello@world.com");

  const constructorArg = vi.mocked(SignJWT).mock.calls[0][0];
  expect(constructorArg).toMatchObject({
    userId: "user-456",
    email: "hello@world.com",
  });
});

test("createSession sets secure flag based on NODE_ENV", async () => {
  const { createSession } = await import("@/lib/auth");

  await createSession("user-1", "a@b.com");

  const options = mockCookieStore.set.mock.calls[0][2];
  expect(options.secure).toBe(process.env.NODE_ENV === "production");
});

test("getSession returns payload when valid token exists", async () => {
  const { jwtVerify } = await import("jose");
  const { getSession } = await import("@/lib/auth");

  mockCookieStore.get.mockReturnValue({ value: "valid-token" });
  vi.mocked(jwtVerify).mockResolvedValue({
    payload: { userId: "user-456", email: "user@test.com" },
    protectedHeader: { alg: "HS256" },
  } as any);

  const session = await getSession();

  expect(mockCookieStore.get).toHaveBeenCalledWith("auth-token");
  expect(jwtVerify).toHaveBeenCalledWith("valid-token", expect.anything());
  expect(session).toMatchObject({ userId: "user-456", email: "user@test.com" });
});

test("getSession returns null when no cookie exists", async () => {
  const { getSession } = await import("@/lib/auth");

  mockCookieStore.get.mockReturnValue(undefined);

  const session = await getSession();
  expect(session).toBeNull();
});

test("getSession returns null when token verification fails", async () => {
  const { jwtVerify } = await import("jose");
  const { getSession } = await import("@/lib/auth");

  mockCookieStore.get.mockReturnValue({ value: "bad-token" });
  vi.mocked(jwtVerify).mockRejectedValue(new Error("invalid signature"));

  const session = await getSession();
  expect(session).toBeNull();
});

test("verifySession returns payload from a valid request cookie", async () => {
  const { jwtVerify } = await import("jose");
  const { verifySession } = await import("@/lib/auth");
  const { NextRequest } = await import("next/server");

  vi.mocked(jwtVerify).mockResolvedValue({
    payload: { userId: "user-789", email: "req@test.com" },
    protectedHeader: { alg: "HS256" },
  } as any);

  const request = new NextRequest("http://localhost:3000/api/test", {
    headers: { cookie: "auth-token=some-valid-token" },
  });

  const session = await verifySession(request);

  expect(jwtVerify).toHaveBeenCalledWith("some-valid-token", expect.anything());
  expect(session).toMatchObject({ userId: "user-789", email: "req@test.com" });
});

test("verifySession returns null when request has no auth cookie", async () => {
  const { verifySession } = await import("@/lib/auth");
  const { NextRequest } = await import("next/server");

  const request = new NextRequest("http://localhost:3000/api/test");

  const session = await verifySession(request);
  expect(session).toBeNull();
});

test("verifySession returns null for invalid token in request", async () => {
  const { jwtVerify } = await import("jose");
  const { verifySession } = await import("@/lib/auth");
  const { NextRequest } = await import("next/server");

  vi.mocked(jwtVerify).mockRejectedValue(new Error("invalid signature"));

  const request = new NextRequest("http://localhost:3000/api/test", {
    headers: { cookie: "auth-token=garbage-token" },
  });

  const session = await verifySession(request);
  expect(session).toBeNull();
});

test("deleteSession deletes the auth-token cookie", async () => {
  const { deleteSession } = await import("@/lib/auth");

  await deleteSession();

  expect(mockCookieStore.delete).toHaveBeenCalledOnce();
  expect(mockCookieStore.delete).toHaveBeenCalledWith("auth-token");
});
