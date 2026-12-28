import BLOG from '@/blog.config'

/**
 * Editorial 首页加载骨架：暖纸白 / 碳黑原生双模对称刊物排版
 */
export const EditorialIndexLoading = () => (
  <div
    data-loading-theme='editorial'
    data-loading-layout='LayoutIndex'
    aria-hidden='true'
    className='min-h-[85vh] w-full bg-[#f7f6f3] dark:bg-[#07070a]'>
    <div className='mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8'>
      <div className='grid gap-10 lg:grid-cols-12'>
        <section className='space-y-5 lg:col-span-7'>
          <div className='aspect-[16/10] w-full animate-pulse rounded-2xl bg-black/[0.06] dark:bg-white/[0.06]' />
          <div className='h-8 w-4/5 animate-pulse rounded-lg bg-black/[0.06] dark:bg-white/[0.06]' />
          <div className='h-4 w-2/3 animate-pulse rounded-full bg-black/[0.05] dark:bg-white/[0.05]' />
        </section>
        <section className='space-y-6 lg:col-span-5 lg:border-l lg:border-black/[0.07] lg:pl-10 dark:lg:border-white/[0.08]'>
          <div className='h-44 w-full animate-pulse rounded-2xl bg-black/[0.05] dark:bg-white/[0.05]' />
          {[0, 1].map(item => (
            <div
              key={item}
              className='flex items-center gap-5 border-t border-black/[0.07] pt-6 dark:border-white/[0.08]'>
              <div className='min-w-0 flex-1 space-y-2.5'>
                <div className='h-5 w-4/5 animate-pulse rounded bg-black/[0.06] dark:bg-white/[0.06]' />
                <div className='h-3.5 w-2/3 animate-pulse rounded-full bg-black/[0.04] dark:bg-white/[0.04]' />
              </div>
              <div className='h-24 w-32 shrink-0 animate-pulse rounded-xl bg-black/[0.06] dark:bg-white/[0.06]' />
            </div>
          ))}
        </section>
      </div>

      <div className='mt-12 grid gap-6 border-t border-black/[0.07] pt-8 md:grid-cols-2 lg:grid-cols-4 dark:border-white/[0.08]'>
        {[0, 1, 2, 3].map(item => (
          <div key={item} className='space-y-3'>
            <div className='aspect-[16/10] w-full animate-pulse rounded-xl bg-black/[0.05] dark:bg-white/[0.05]' />
            <div className='h-4 w-4/5 animate-pulse rounded bg-black/[0.06] dark:bg-white/[0.06]' />
            <div className='h-3 w-1/3 animate-pulse rounded-full bg-black/[0.04] dark:bg-white/[0.04]' />
          </div>
        ))}
      </div>
    </div>
  </div>
)

export const EditorialPageLoading = () => (
  <div
    data-loading-theme='editorial'
    data-loading-layout='page'
    aria-hidden='true'
    className='min-h-screen w-full bg-[#f7f6f3] px-5 py-12 sm:px-8 dark:bg-[#07070a]'>
    <div className='mx-auto w-full max-w-[48rem] space-y-5'>
      <div className='h-9 w-3/4 animate-pulse rounded-lg bg-black/[0.06] dark:bg-white/[0.06]' />
      <div className='h-4 w-full animate-pulse rounded-full bg-black/[0.04] dark:bg-white/[0.04]' />
      <div className='h-4 w-5/6 animate-pulse rounded-full bg-black/[0.04] dark:bg-white/[0.04]' />
    </div>
  </div>
)

/**
 * 保留 Magzine 原有杂志风骨架，确保存量站长首屏稳定
 */
export const MagzinePageLoading = () => (
  <div
    data-loading-theme='magzine'
    data-loading-layout='page'
    className='min-h-screen w-full bg-[#f6f6f1] dark:bg-black'
  />
)

export const MagzineIndexLoading = () => (
  <div
    data-loading-theme='magzine'
    data-loading-layout='LayoutIndex'
    className='pt-10 md:pt-18 w-full bg-[#f6f6f1] dark:bg-black'>
    <div className='mx-auto w-full max-w-screen-3xl px-4 py-10 lg:px-0'>
      <div className='grid gap-10 xl:grid-cols-2'>
        <section className='space-y-5'>
          <div className='h-80 w-full animate-pulse bg-gray-200 dark:bg-gray-800' />
          <div className='h-10 w-4/5 animate-pulse bg-gray-200 dark:bg-gray-800' />
          <div className='h-4 w-2/3 animate-pulse bg-gray-200 dark:bg-gray-800' />
          <div className='h-4 w-24 animate-pulse bg-gray-200 dark:bg-gray-800' />
        </section>
        <section className='space-y-6'>
          <div className='h-48 w-full animate-pulse bg-gray-200 dark:bg-gray-800' />
          {[0, 1].map(item => (
            <div
              key={item}
              className='flex gap-6 border-t border-gray-300 pt-6 dark:border-gray-800'>
              <div className='min-w-0 flex-1 space-y-3'>
                <div className='h-6 w-4/5 animate-pulse bg-gray-200 dark:bg-gray-800' />
                <div className='h-4 w-2/3 animate-pulse bg-gray-200 dark:bg-gray-800' />
                <div className='h-4 w-20 animate-pulse bg-gray-200 dark:bg-gray-800' />
              </div>
              <div className='h-32 w-32 shrink-0 animate-pulse bg-gray-200 dark:bg-gray-800' />
            </div>
          ))}
        </section>
      </div>

      <section className='mt-12'>
        <div className='flex items-center justify-between'>
          <div className='h-7 w-28 animate-pulse bg-gray-200 dark:bg-gray-800' />
          <div className='h-5 w-24 animate-pulse bg-gray-200 dark:bg-gray-800' />
        </div>
        <div className='mt-6 grid gap-8 md:grid-cols-2 xl:grid-cols-4'>
          {[0, 1, 2, 3].map(item => (
            <div
              key={item}
              className='space-y-4 border-t border-gray-300 pt-5 dark:border-gray-800'>
              <div className='h-5 w-3/4 animate-pulse bg-gray-200 dark:bg-gray-800' />
              <div className='h-4 w-24 animate-pulse bg-gray-200 dark:bg-gray-800' />
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
)

/**
 * 其余内置主题兜底骨架：透明继承外层主题底色与前景色，避免强行覆盖杂志暖白底
 */
export const DefaultLayoutLoading = () => (
  <div
    data-loading-theme='default'
    data-loading-layout='page'
    aria-hidden='true'
    className='min-h-[75vh] w-full bg-transparent px-6 py-16'>
    <div className='mx-auto w-full max-w-4xl space-y-5'>
      <div className='h-8 w-2/3 animate-pulse rounded-lg bg-current opacity-[0.06]' />
      <div className='h-4 w-full animate-pulse rounded-full bg-current opacity-[0.06]' />
      <div className='h-4 w-5/6 animate-pulse rounded-full bg-current opacity-[0.06]' />
    </div>
  </div>
)

/**
 * 按当前激活主题与布局返回对应的加载骨架组件，避免跨主题闪屏割裂
 *
 * @param {string} themeName 当前主题名（支持多主题逗号列表）
 * @param {string} layoutName 当前布局名
 */
export const getLayoutLoading = (themeName, layoutName) => {
  const resolvedTheme = String(themeName || BLOG.THEME || '')
    .split(',')[0]
    .trim()
    .toLowerCase()
  const isIndex = layoutName === 'LayoutIndex'

  if (resolvedTheme === 'editorial') {
    return isIndex ? EditorialIndexLoading : EditorialPageLoading
  }
  if (resolvedTheme === 'magzine') {
    return isIndex ? MagzineIndexLoading : MagzinePageLoading
  }
  return DefaultLayoutLoading
}
