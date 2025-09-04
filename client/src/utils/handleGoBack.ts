import type { NavigateFunction } from "react-router-dom";

export const handleGoBack = (
  hasUnsavedChanges: boolean,
  navigate: NavigateFunction
) => {
  if (hasUnsavedChanges) {
    const confirmLeave = window.confirm(
      "You have unsaved changes. Are you sure you want to leave?"
    );
    if (!confirmLeave) return;
  }

  navigate("/");
};
