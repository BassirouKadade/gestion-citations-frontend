import { ClipLoader } from "react-spinners"

type SpinnerProps = {
  size?: number
  className?: string
}

function Spinner({ size = 18, className }: SpinnerProps) {
  return <ClipLoader size={size} className={className} />
}

export { Spinner }
