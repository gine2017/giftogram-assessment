export default function FormFooter({buttonText, disabled}) {
    return (
              <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end", gap: 12 }}>
        <button type="submit" disabled={disabled}>
          {buttonText}
        </button>
      </div>
    )
}