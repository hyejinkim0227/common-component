export const DashBoardBgIcon = ({ width, height, fill = '#D9D9D9' }: { width: number; height: number; fill?: string }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 176 176" fill="none">
    <g clipPath="url(#clip0_3832_80671)">
    <path d="M0 170.588C0 126.405 35.8172 90.5879 80 90.5879H96C140.183 90.5879 176 126.405 176 170.588V176H0V170.588Z" fill={fill}/>
    <circle cx="87.9986" cy="38.8238" r="33.6471" fill={fill}/>
    </g>
    <defs>
    <clipPath id="clip0_3832_80671">
    <rect width="176" height="176" fill={fill}/>
    </clipPath>
    </defs>
    </svg>
  );
};
