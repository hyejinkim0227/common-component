import { forwardRef, type ComponentPropsWithoutRef } from 'react';

type IconTreeProps = Omit<ComponentPropsWithoutRef<'svg'>, 'type'> & {
  type: 'minus' | 'add';
  width?: string | number;
  height?: string | number;
};

const IconTree = forwardRef<SVGSVGElement, IconTreeProps>(
  ({ type, width = '12px', height = '12px', ...svgProps }, ref) => {
    switch (type) {
      case 'minus':
        return (
          <svg
            ref={ref}
            aria-hidden='true'
            xmlns='http://www.w3.org/2000/svg'
            width={width}
            height={height}
            viewBox='0 0 12 12'
            {...svgProps}
          >
            <g id='icon-' transform='translate(-344 -299)'>
              <g
                id='사각형_3608'
                data-name='사각형 3608'
                transform='translate(344 299)'
                fill='#fff'
                stroke='#cacbcc'
                strokeWidth='1'
              >
                <rect width='12' height='12' rx='2' stroke='none' />
                <rect
                  x='0.5'
                  y='0.5'
                  width='11'
                  height='11'
                  rx='1.5'
                  fill='none'
                />
              </g>
              <rect
                id='사각형_3612'
                data-name='사각형 3612'
                width='6'
                height='1'
                transform='translate(347 304.5)'
                fill='#cacbcc'
              />
            </g>
          </svg>
        );
      case 'add':
        return (
          <svg
            ref={ref}
            aria-hidden='true'
            xmlns='http://www.w3.org/2000/svg'
            width={width}
            height={height}
            viewBox='0 0 12 12'
            {...svgProps}
          >
            <g id='icon_' data-name='icon+' transform='translate(-360 -329)'>
              <rect
                id='사각형_3609'
                data-name='사각형 3609'
                width='12'
                height='12'
                rx='2'
                transform='translate(360 329)'
                fill='#4f5155'
              />
              <rect
                id='사각형_3613'
                data-name='사각형 3613'
                width='6'
                height='1'
                transform='translate(363 334.5)'
                fill='#fff'
              />
              <rect
                id='사각형_3614'
                data-name='사각형 3614'
                width='6'
                height='1'
                transform='translate(366.5 332) rotate(90)'
                fill='#fff'
              />
            </g>
          </svg>
        );
      default:
        console.error('IconArrow 일치하는 type 없음');
        return <>?</>;
    }
  },
);

IconTree.displayName = 'IconTree';

export default IconTree;
