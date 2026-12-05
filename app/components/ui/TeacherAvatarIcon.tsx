// Ícone “Training” do Flaticon (id 7855621), usado como máscara para herdar a
// cor online/offline do avatar. Licença gratuita do Flaticon: requer atribuição.
const TEACHER_AVATAR_ICON = "/icons/teacher-training.png";

type TeacherAvatarIconProps = {
  className?: string;
};

export const TeacherAvatarIcon = ({
  className = "size-5",
}: TeacherAvatarIconProps) => (
  <span
    aria-hidden="true"
    className={`bg-current ${className}`}
    style={{
      maskImage: `url(${TEACHER_AVATAR_ICON})`,
      WebkitMaskImage: `url(${TEACHER_AVATAR_ICON})`,
      maskSize: "contain",
      WebkitMaskSize: "contain",
      maskRepeat: "no-repeat",
      WebkitMaskRepeat: "no-repeat",
      maskPosition: "center",
      WebkitMaskPosition: "center",
    }}
  />
);
