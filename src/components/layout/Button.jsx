import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'font-cta font-semibold tracking-[2px] uppercase transition-all duration-300 inline-flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-gradient-to-r from-royal-gold to-royal-goldLight text-royal-black hover:scale-105 hover:shadow-gold-glow relative overflow-hidden group',
    secondary: 'border-2 border-royal-gold text-royal-gold bg-transparent hover:bg-royal-gold hover:text-royal-black hover:border-transparent',
  };
  
  const sizes = {
    sm: 'px-6 py-2 text-xs',
    md: 'px-8 py-3 text-sm',
    lg: 'px-12 py-4 text-base',
  };
  
  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
      {variant === 'primary' && (
        <span className="absolute inset-0 -translate-x-full transform bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full"></span>
      )}
    </button>
  )
}

export default Button