import { IconProps } from '@/types/components';

export default function SelectBoxIcon({
  state,
  width = '16px',
  height = '16px',
  color,
}: IconProps) {
  const iconColor = color || 'currentColor';

  //--color-gray-800

  switch (state) {
    case 'show':
      return (
        <svg aria-hidden='true'
          id='icon_up_bk16'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 16 16'
        >
          <rect
            id='사각형_25'
            data-name='사각형 25'
            width='16'
            height='16'
            fill='none'
          />
          <path
            id='_972e2925b761691aa5f75a242b4605b8'
            data-name='972e2925b761691aa5f75a242b4605b8'
            d='M4.165,10.4a.563.563,0,0,0,.8,0L8.5,6.859,12.044,10.4a.563.563,0,1,0,.8-.8L8.9,5.665a.563.563,0,0,0-.8,0L4.165,9.6A.563.563,0,0,0,4.165,10.4Z'
            transform='translate(-0.674 -0.033)'
            fill={iconColor}
          />
        </svg>
      );

    default:
      return (
        <svg aria-hidden='true'
          id='icon_che_close_bk'
          xmlns='http://www.w3.org/2000/svg'
          width={width}
          height={height}
          viewBox='0 0 16 16'
        >
          <rect
            id='사각형_25'
            data-name='사각형 25'
            width='16'
            height='16'
            fill='none'
          />
          <path
            id='_972e2925b761691aa5f75a242b4605b8'
            data-name='972e2925b761691aa5f75a242b4605b8'
            d='M4.165,5.665a.563.563,0,0,1,.8,0L8.5,9.207l3.542-3.542a.563.563,0,1,1,.8.8L8.9,10.4a.563.563,0,0,1-.8,0l-3.94-3.94A.563.563,0,0,1,4.165,5.665Z'
            transform='translate(-0.674 -0.033)'
            fill={iconColor}
          />
        </svg>
      );
  }
}
