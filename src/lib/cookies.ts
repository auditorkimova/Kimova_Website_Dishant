import Cookies from 'js-cookie';

export const setClientCookie = (name: string, value: string) => {
    Cookies.set(name, value, { expires: 365, sameSite: 'strict' });
};

export const getClientCookie = (name: string) => {
    return Cookies.get(name);
};
