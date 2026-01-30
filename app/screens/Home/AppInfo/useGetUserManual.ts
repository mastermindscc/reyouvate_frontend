import {getUserManual, useText} from '@localization';
import {useAppSelector} from '@redux/reduxHook';
import {useState, useEffect} from 'react';

function useGetUserManual() {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const currentLanguage = useAppSelector(state => state?.app?.currentLanguage);
  const {TEXT} = useText();

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await getUserManual(currentLanguage);
        setContent(res);
      } catch (error) {
        setContent(TEXT.INFO_ERROR);
      } finally {
        setLoading(false);
      }
    })();
  }, [currentLanguage]);

  return {content, loading};
}

export default useGetUserManual;
