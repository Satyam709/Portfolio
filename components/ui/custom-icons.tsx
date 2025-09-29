import Image from "next/image";
export const Golang = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <Image
      alt="Golang"
      src="/Go-Logo_Blue.svg"
      width={32}
      height={32}
      className={className}
    />
  );
};

export const GSoC = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <Image
      src="/GSoC-icon.svg"
      width={28}
      height={28}
      alt="Google Summer of Code"
    />
  );
};

export const ApiValidatorLogo = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <Image
      src="/api-validator.png"
      width={28}
      height={28}
      alt="Google Summer of Code"
    />
  );
};

