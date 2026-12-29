import Head from 'next/head'
import { GetStaticProps, GetStaticPaths } from 'next'

import { ArrowLeft, ArrowRight } from '@/components/Icons'
import Date from '@/components/Date'
import Layout from '@/components/Layout'
import { PostData, getAllPostIds, getPostData } from '@/lib/posts'
import { Body, MorePosts, PreviousCard, NextCard } from '@/styles/pages/Post'

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = getAllPostIds()

  return {
    paths,
    fallback: false
  }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const postData = await getPostData(params?.id as string)

  return {
    props: {
      postData
    }
  }
}

interface IPost {
  postData: PostData
}

const Post = ({ postData }: IPost) => (
  <Layout>
    <Head>
      <title>{postData.title}</title>
      <meta name='description' content={postData.description} />
    </Head>
    <article>
      <h1>{postData.title}</h1>
      <Date date={postData.date} />
      <Body dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
    </article>
    <MorePosts aria-label='More posts'>
      {postData.previousPost && (
        <PreviousCard href={`/posts/${postData.previousPost.id}`}>
          <span>
            <ArrowLeft width={18} height={18} />
            Previous
          </span>
          {postData.previousPost.title}
        </PreviousCard>
      )}
      {postData.nextPost && (
        <NextCard href={`/posts/${postData.nextPost.id}`}>
          <span>
            Next
            <ArrowRight width={18} height={18} />
          </span>
          {postData.nextPost.title}
        </NextCard>
      )}
    </MorePosts>
  </Layout>
)

export default Post
