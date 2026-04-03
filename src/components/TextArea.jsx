export default function TextArea(props) {
  return <textarea {...props} style={{ width: "100%", padding: 8, ...props.style }} />;
}
