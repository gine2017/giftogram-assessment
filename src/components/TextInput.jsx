export default function TextInput(props) {
  return <input {...props} style={{ width: "100%", padding: 8, ...props.style }} />;
}

