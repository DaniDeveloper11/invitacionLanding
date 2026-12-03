import Image from 'next/image'
import clsx from 'clsx'

import { site } from '@/config/site'
import logo from '@/images/landing/logo.png'

export function Logo({ className, withTagline = true, ...props }) {
  return (
    <div className={clsx('flex items-center gap-2', className)} {...props}>
      <Image
        src={logo}
        alt=""
        className="h-10 w-10 rounded-sm object-contain"
        unoptimized
      />
      <span className="flex flex-col gap-0.5 font-body">
        <span className="text-base leading-none tracking-[0.02em] text-on-surface">
          {site.brand}
        </span>
        {withTagline && (
          <span className="text-xs leading-4 text-on-surface-variant">
            {site.lema}
          </span>
        )}
      </span>
    </div>
  )
}
