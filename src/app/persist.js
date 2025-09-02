const KEY = 'app_state_v1';

export const loadState = () => {
    try {
        const raw = localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : undefined;
    } catch {
        return undefined;
    }
};

export const saveState = (state) => {
    try {
        localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
        console.warn('[persist] saveState failed:' ,e);
    }
};