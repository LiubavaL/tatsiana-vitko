import { formatDate } from '@/helpers/date'
import { Post } from '@/payload-types'
import { Stack, Heading, Text, Image } from '@chakra-ui/react'
import Link from 'next/link'

export default function ArticleCard(props: { article: Post }) {
  const { title, description, updatedAt, backgroundImage, id } = props.article

  return (
    <Link href={`/articles/${id}`}>
      <Stack maxW="sm" gap="2">
        {backgroundImage?.url && <Image src={backgroundImage.url} alt="Обложка статьи" />}
        {title && (
          <Heading as="h3" lineHeight="1.5" fontSize="xl" fontWeight="normal">
            {title}
          </Heading>
        )}
        {description && (
          <Text color="fg.muted" fontWeight="light" lineHeight="1.5">
            {description}
          </Text>
        )}
        <Text color="fg.muted" textStyle="sm">
          {formatDate(updatedAt)}
        </Text>
      </Stack>
    </Link>
  )
}
