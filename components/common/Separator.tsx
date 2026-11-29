type Props = {
  my?: string;
};

export default function Separator({ my = "10px" }: Props) {
  return (
    <div
      className="w-full h-px bg-dark-gray"
      style={{ marginTop: my, marginBottom: my }}
    />
  );
}
