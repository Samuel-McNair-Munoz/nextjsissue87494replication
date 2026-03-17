import {serverFunc} from '@sm/servercode';
import { InferGetServerSidePropsType } from 'next';
export const getServerSideProps = async () => {
  console.log("run getServerSideProps");

  await serverFunc();

  return { props: { message: "Hello from component!" } };
};

const Page = ({
  message,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  return (
    <div
      className={`flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black`}
    >
      {message}
    </div>
  );
};

export default Page;