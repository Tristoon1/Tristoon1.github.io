import { BlogPosts } from 'app/components/posts'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Tristan Raymond
      </h1>
      <p className="mb-4">
        {`I'm a computer science student at John Abbott College. My interests are video games and helping people. My skills are problem solving and rapid learning.`}
      </p>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
