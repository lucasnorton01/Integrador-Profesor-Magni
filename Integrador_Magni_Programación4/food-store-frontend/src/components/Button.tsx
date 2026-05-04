interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger';
}

export const Button = ({ children, variant = 'primary', ...props }: Props) => {
  const styles = variant === 'primary' 
    ? "bg-orange-500 hover:bg-orange-600 text-white" 
    : "bg-red-500 hover:bg-red-600 text-white";
    
  return (
    <button className={`${styles} px-4 py-2 rounded-lg transition-colors font-medium`} {...props}>
      {children}
    </button>
  );
};