import lotus from "@/assets/lotus-logo.png";

export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <img
      src={lotus}
      alt="IP-SAKTI Sahayak lotus emblem"
      width={size}
      height={size}
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  );
}