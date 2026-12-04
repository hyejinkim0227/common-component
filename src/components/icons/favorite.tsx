// #4f5155

export default function IconFavorite({
  type,
  width = '28px',
  height = '28px',
  color = 'currentColor',
}) {
  switch (type) {
    case 'large':
      return (
        <svg aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 28 28'
        >
          <g id='icon_favo_bk28' transform='translate(4 4)'>
            <rect
              id='사각형_15'
              data-name='사각형 15'
              width='28'
              height='28'
              transform='translate(-4 -4)'
              fill='none'
            />
            <path
              id='_6c8a01acce8d142c65301ac8f47dc0e1'
              data-name='6c8a01acce8d142c65301ac8f47dc0e1'
              d='M9.861.426,12.1,4.921a.768.768,0,0,0,.577.422l5.006.723a.771.771,0,0,1,.51.3.743.743,0,0,1-.082,1l-3.626,3.513a.734.734,0,0,0-.218.672l.874,4.951a.759.759,0,0,1-.629.861.832.832,0,0,1-.5-.077L9.547,14.944a.752.752,0,0,0-.716,0L4.339,17.294a.783.783,0,0,1-1.04-.319.765.765,0,0,1-.079-.482l.874-4.951a.759.759,0,0,0-.218-.672L.224,7.358a.758.758,0,0,1,0-1.076.879.879,0,0,1,.437-.215l5.006-.723a.785.785,0,0,0,.577-.422L8.481.426A.757.757,0,0,1,8.923.04a.77.77,0,0,1,.589.042A.789.789,0,0,1,9.861.426Z'
              transform='translate(0.828 1.31)'
              fill='none'
              stroke={color}
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1.2'
              fillRule='evenodd'
            />
          </g>
        </svg>
      );
    case 'small-on':
      return (
        //#de0012
        <svg aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 16 16'
        >
          <g id='icon_favo_on_28' transform='translate(2 2.389)'>
            <rect
              id='사각형_15'
              data-name='사각형 15'
              width='16'
              height='16'
              transform='translate(-2 -2.389)'
              fill='none'
            />
            <path
              id='_6c8a01acce8d142c65301ac8f47dc0e1'
              data-name='6c8a01acce8d142c65301ac8f47dc0e1'
              d='M6.6.285l1.5,3.007a.514.514,0,0,0,.386.282l3.35.484a.516.516,0,0,1,.341.2.5.5,0,0,1-.055.666L9.69,7.273a.491.491,0,0,0-.146.449l.585,3.313a.508.508,0,0,1-.421.576.557.557,0,0,1-.333-.052L6.387,10a.5.5,0,0,0-.479,0l-3,1.573a.524.524,0,0,1-.7-.213.512.512,0,0,1-.053-.323L2.74,7.723a.508.508,0,0,0-.146-.449L.15,4.923a.507.507,0,0,1,0-.72.588.588,0,0,1,.292-.144l3.35-.484a.525.525,0,0,0,.386-.282L5.674.285a.506.506,0,0,1,.3-.259.515.515,0,0,1,.394.028A.528.528,0,0,1,6.6.285Z'
              transform='translate(-0.331 -0.008)'
              fill={color}
              stroke={color}
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1.2'
              fillRule='evenodd'
            />
          </g>
        </svg>
      );
    case 'small-off':
      return (
        <svg aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 16 16'
        >
          <g id='icon_favo_off_28' transform='translate(2 2.389)'>
            <rect
              id='사각형_15'
              data-name='사각형 15'
              width='16'
              height='16'
              transform='translate(-2 -2.389)'
              fill='none'
            />
            <path
              id='_6c8a01acce8d142c65301ac8f47dc0e1'
              data-name='6c8a01acce8d142c65301ac8f47dc0e1'
              d='M6.6.285l1.5,3.007a.514.514,0,0,0,.386.282l3.35.484a.516.516,0,0,1,.341.2.5.5,0,0,1-.055.666L9.69,7.273a.491.491,0,0,0-.146.449l.585,3.313a.508.508,0,0,1-.421.576.557.557,0,0,1-.333-.052L6.387,10a.5.5,0,0,0-.479,0l-3,1.573a.524.524,0,0,1-.7-.213.512.512,0,0,1-.053-.323L2.74,7.723a.508.508,0,0,0-.146-.449L.15,4.923a.507.507,0,0,1,0-.72.588.588,0,0,1,.292-.144l3.35-.484a.525.525,0,0,0,.386-.282L5.674.285a.506.506,0,0,1,.3-.259.515.515,0,0,1,.394.028A.528.528,0,0,1,6.6.285Z'
              transform='translate(-0.331 -0.008)'
              fill='none'
              stroke='#acafb2'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1.2'
              fillRule='evenodd'
            />
          </g>
        </svg>
      );
  }
}
