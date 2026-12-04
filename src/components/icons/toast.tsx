export default function IconToast({
  type,
  // width = '20px',
  // height = '20px',
  // color = 'currentColor',
  // ...props
}) {
  switch (type) {
    case 'error':
      return (
        <svg aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          width='20'
          height='20'
          viewBox='0 0 20 20'
        >
          <g id='icon_error_20' transform='translate(-101 -910)'>
            <path
              id='_99c08f129baa640b2d6b184195d31430'
              data-name='99c08f129baa640b2d6b184195d31430'
              d='M10.535,2A8.535,8.535,0,1,1,2,10.535,8.535,8.535,0,0,1,10.535,2Zm0,1.423a7.113,7.113,0,1,0,7.113,7.113A7.113,7.113,0,0,0,10.535,3.423Z'
              transform='translate(100.465 909.465)'
              fill='#ff574e'
            />
            <rect
              id='사각형_3776'
              data-name='사각형 3776'
              width='20'
              height='20'
              transform='translate(101 910)'
              fill='none'
            />
            <line
              id='선_8'
              data-name='선 8'
              y1='5.078'
              x2='5.078'
              transform='translate(108.461 917.461)'
              fill='none'
              stroke='#ff574e'
              strokeLinecap='round'
              strokeWidth='1.5'
            />
            <line
              id='선_9'
              data-name='선 9'
              x1='5.078'
              y1='5.078'
              transform='translate(108.461 917.461)'
              fill='none'
              stroke='#ff574e'
              strokeLinecap='round'
              strokeWidth='1.5'
            />
          </g>
        </svg>
      );
    case 'success':
      return (
        <svg aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          width='20'
          height='20'
          viewBox='0 0 20 20'
        >
          <g id='icon_success_20' transform='translate(-126 -910)'>
            <path
              id='c38644dded32234883a43e92a9d42a94'
              d='M12.043,5.357A.712.712,0,0,1,13.05,6.364L7.7,11.713a.712.712,0,0,1-1.007,0L4.02,9.039A.712.712,0,1,1,5.027,8.031L7.2,10.2l4.845-4.845ZM8.535,0A8.536,8.536,0,1,1,2.5,2.5,8.509,8.509,0,0,1,8.535,0Zm5.028,3.507a7.112,7.112,0,1,0,2.082,5.028,7.089,7.089,0,0,0-2.082-5.028Z'
              transform='translate(127.551 911.465)'
              fill='#3abf59'
            />
            <rect
              id='사각형_3777'
              data-name='사각형 3777'
              width='20'
              height='20'
              transform='translate(126 910)'
              fill='none'
            />
          </g>
        </svg>
      );
    case 'warning':
      return (
        <svg aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          width='20'
          height='20'
          viewBox='0 0 20 20'
        >
          <g id='icon_warning_20' transform='translate(-151 -910)'>
            <g
              id='b8c4710868bb166633bfb7771a9b9377'
              transform='translate(151.172 910.172)'
            >
              <rect
                id='사각형_3775'
                data-name='사각형 3775'
                width='20'
                height='20'
                transform='translate(-0.172 -0.172)'
                fill='none'
              />
              <line
                id='선_6'
                data-name='선 6'
                y2='4'
                transform='translate(9.828 6.828)'
                fill='none'
                stroke='#ffc244'
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='1.5'
              />
              <path
                id='패스_3642'
                data-name='패스 3642'
                d='M30.993,32.617l-6.8,11.753a1.237,1.237,0,0,0,1.071,1.857H38.867a1.237,1.237,0,0,0,1.071-1.857l-6.8-11.753a1.237,1.237,0,0,0-2.142,0Z'
                transform='translate(-22.236 -29.595)'
                fill='none'
                stroke='#ffc244'
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='1.5'
              />
              <circle
                id='타원_70'
                data-name='타원 70'
                cx='1'
                cy='1'
                r='1'
                transform='translate(8.828 12.628)'
                fill='#ffc244'
              />
            </g>
            <rect
              id='사각형_3778'
              data-name='사각형 3778'
              width='20'
              height='20'
              transform='translate(151 910)'
              fill='none'
            />
          </g>
        </svg>
      );

    default:
      console.error('IconArrow 일치하는 type 없음');
      return <>?</>;
  }
}
