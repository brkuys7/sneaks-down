export interface ToastItem {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export function useToast() {
  const toasts = useState<ToastItem[]>('app-toasts', () => []);

  const show = (message: string, type: ToastItem['type'] = 'info', duration = 3000) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    toasts.value.push({ id, message, type });
    if (import.meta.client) {
      setTimeout(() => remove(id), duration);
    }
  };

  const remove = (id: number) => {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  };

  return { toasts, show, remove };
}