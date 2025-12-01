import { ReactNode } from "react";

interface InfoCardProps {
  title: string;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

const InfoCard = ({ title, children, icon, className = "" }: InfoCardProps) => {
  return (
    <div className={`card-elevated transition-transform hover:-translate-y-1 ${className}`}>
      {icon && <div className="text-accent mb-4">{icon}</div>}
      <h3 className="heading-card mb-3">{title}</h3>
      <div className="text-body">{children}</div>
    </div>
  );
};

export default InfoCard;
