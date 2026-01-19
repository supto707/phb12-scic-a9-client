import Cookies from 'js-cookie';

const AUTH_COOKIE = 'mock_auth_token';

export const login = (email: string) => {
    // In a real app, this would be a JWT from a server
    Cookies.set(AUTH_COOKIE, JSON.stringify({ email, loggedInAt: new Date().toISOString() }), { expires: 1 });
};

export const logout = () => {
    Cookies.remove(AUTH_COOKIE);
};

export const getSession = () => {
    const session = Cookies.get(AUTH_COOKIE);
    return session ? JSON.parse(session) : null;
};

export const isAuthenticated = () => {
    return !!Cookies.get(AUTH_COOKIE);
};
