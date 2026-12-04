export default function WindSpeedIcon({
  width = '20px',
  height = '18px',
  color = '#7C8284',
}) {
  //--color-gray-800
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 20 18'
      fill='none'
    >
      <path
        d='M13.7639 3.99999C14.3132 3.38624 15.1115 2.99999 16 2.99999C17.6569 2.99999 19 4.34314 19 5.99999C19 7.65688 17.6569 8.99998 16 8.99998H1M6.50925 1.66667C6.87546 1.2575 7.40765 1 7.99998 1C9.10458 1 9.99998 1.89543 9.99998 2.99999C9.99998 4.10456 9.10458 4.99999 7.99998 4.99999H1M9.50928 16.3333C9.87548 16.7425 10.4077 17 11 17C12.1046 17 13 16.1046 13 15C13 13.8954 12.1046 13 11 13H1'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}
