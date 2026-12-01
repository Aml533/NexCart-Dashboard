# Shared UI

Import the components from `src/components/ui`:

```jsx
import { Button, Input, Select, Modal, Pagination, StatusBadge,
  LoadingState, EmptyState, ErrorState, notify } from "../components/ui";
```

The preview is available at `/shared-ui`. Use `notify.success("Saved")`, `notify.error("Could not save")`, and `notify.promise(promise, { pending: "Saving", success: "Saved", error: "Failed" })` for consistent notifications.
