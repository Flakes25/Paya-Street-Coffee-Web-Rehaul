import AppButton from "./AppButton";

export default function EmptyState({ title, message, actionLabel, onAction }) {
  return (
    <div className="text-center py-5">
      <h3 className="h4">{title}</h3>
      <p className="text-body-secondary">{message}</p>
      {actionLabel && onAction && (
        <AppButton onClick={onAction} isOutline>
          {actionLabel}
        </AppButton>
      )}
    </div>
  );
}