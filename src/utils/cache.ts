const cache = new Map<string, any>();

export const setCache = (key: string, value: any, ttl= 300000) =>{
    cache.set(key, value);
    setTimeout(() => cache.delete(key), ttl);
};

export const getCache = (key: string) => {
    return cache.get(key);
}