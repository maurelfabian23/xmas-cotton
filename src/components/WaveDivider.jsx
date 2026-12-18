export default function WaveDivider({ fill = '#F6EFE4', flip = false }) {
  return (
    <svg
      className="wave-divider"
      viewBox="0 0 460 28"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={flip ? { transform: 'scaleY(-1)', marginTop: 0, marginBottom: '-27px' } : undefined}
    >
      <path
        d="M0,18 Q28,0 58,16 T115,15 T173,16 T230,14 T288,16 T345,15 T403,16 T460,14 L460,28 L0,28 Z"
        fill={fill}
      />
    </svg>
  );
}
