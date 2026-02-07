import Image from "next/image";

const Avatar = () => {
  return (
    <div className="hidden xl:flex xl:max-w-none pointer-events-none select-none items-end h-full">
      <Image
        src="/home-2.png"
        alt="avatar"
        width={737}
        height={678}
        className="translate-z-0 w-auto h-full"
      />
    </div>
  );
};

export default Avatar;
