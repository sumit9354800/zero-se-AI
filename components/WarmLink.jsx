'use client';
// Link jo page ko pehle se tabhi laata hai jab ungli ya mouse uspar aaye.
// Jahan bahut saare link hon (maths ka naksha), ya page ki apni alag CSS ho (maths), wahan yahi lagao.
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function WarmLink({ href, ...rest }) {
  const router = useRouter(), warm = () => router.prefetch(href);
  return <Link href={href} prefetch={false} onPointerEnter={warm} onFocus={warm} {...rest} />;
}
