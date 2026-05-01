function Button({
  children,
  variant = 'primary',
  size = 'medium',
  type = 'button',
  ...rest
}) {
  const allowedVariants = ['primary', 'secondary']
  const allowedSizes = ['small', 'medium', 'large']

  const safeVariant = allowedVariants.includes(variant) ? variant : 'primary'
  const safeSize = allowedSizes.includes(size) ? size : 'medium'

  return (
    <button
      type={type}
      className={`btn btn-${safeVariant} btn-${safeSize}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
