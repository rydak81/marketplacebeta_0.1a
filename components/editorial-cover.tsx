type Props = { cover?: { src: string; alt: string }; thumbnail?: boolean }

export function EditorialCover({ cover, thumbnail = false }: Props) {
  if (!cover) return null
  return <img src={cover.src} alt={thumbnail ? '' : cover.alt} width={1280} height={670}
    loading={thumbnail ? 'lazy' : 'eager'} decoding="async"
    className={thumbnail ? 'mb-4 block h-auto w-full rounded-lg' : 'my-6 block h-auto w-full rounded-xl'} />
}
