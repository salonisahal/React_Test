import React from 'react'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'outline' | 'ghost'
}

const variants = {
  primary: 'bg-primary text-white hover:bg-purple-800 dark:hover:bg-purple-600',
  outline:
    'border border-purple-100 text-primary hover:border-primary hover:text-primary dark:border-purple-900 dark:hover:border-accent',
  ghost: 'text-primary hover:bg-purple-50 dark:hover:bg-purple-950',
}

const Button = ({ variant = 'primary', className = '', ...props }: ButtonProps) => (
  <button
    className={`rounded-full px-5 py-2 text-sm font-semibold transition ${variants[variant]} ${className}`}
    {...props}
  />
)

export default Button
