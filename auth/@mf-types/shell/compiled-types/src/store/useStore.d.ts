interface AppState {
    user: any;
    loading: boolean;
    setUser: (user: any) => void;
    setLoading: (val: any) => void;
    theme: string;
    setTheme: (theme: string) => void;
    toggleTheme: () => void;
}
declare const useStore: import("zustand").UseBoundStore<import("zustand").StoreApi<AppState>>;
export default useStore;
