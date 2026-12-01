import { toast } from "react-toastify";

export const notify = {
  success: (message) => toast.success(message),
  error: (message) => toast.error(message),
  loading: (message) => toast.info(message, { autoClose: false }),
  dismiss: (id) => toast.dismiss(id),
  promise: (promise, messages) => toast.promise(promise, messages),
};
