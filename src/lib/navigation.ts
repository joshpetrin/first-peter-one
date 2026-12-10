import { router } from 'expo-router';

export function openPractice(verse: number) {
  router.push({
    pathname: '/practice',
    params: {
      verse: String(verse),
      nonce: String(Date.now()),
    },
  });
}

export function openRead() {
  router.push('/read');
}
