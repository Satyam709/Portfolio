import Image from "next/image";
export const Golang = ({
  className,
}: {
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
  className,
}: {
  className?: string;
}) => {
  return (
    <Image
      src="/GSoC-icon.svg"
      width={28}
      height={28}
      alt="Google Summer of Code"
      className={className}
    />
  );
};

export const ApiValidatorLogo = ({
  className,
}: {
  className?: string;
}) => {
  return (
    <Image
      src="/api-validator.png"
      width={28}
      height={28}
      alt="Api Validator"
      className={className}
    />
  );
};

