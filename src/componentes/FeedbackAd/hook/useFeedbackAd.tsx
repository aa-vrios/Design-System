import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { IFeedbackData, ISurveyData, IUser, IUserSurveyData } from '../types';

type UserId = {
  gid: string;
  email?: string;
  type: 'tourist' | 'partner' | 'lead' | 'admin';
};

function setCookie(name: string, value: string, expires: string) {
  const expiresDate = new Date(expires).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(
    value,
  )}; expires=${expiresDate}; path=/`;
}

function isFeedbackModalClosed() {
  const cookies = document.cookie.split('; ');
  return cookies.some((cookie) =>
    cookie.startsWith('isModalFeedbackAdClosed='),
  );
}

const useFeedbackAd = (
  reference: string,
  userSurveyData: IUserSurveyData,
  updateFeedback?: (data: IFeedbackData) => Promise<void>,
) => {
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState(0);
  const [onError, setError] = useState(false);
  const [nextScreen, setNextScreen] = useState(false);
  const [finish, setFinish] = useState(false);
  const [messageValue, setMessageValue] = useState('');
  const cookieName = `isModalFeedbackAdClosed_${reference}`;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { urlSurvey, type, version, listing_id, listing_type, user } =
    userSurveyData;
  const surveyData: ISurveyData = {
    type,
    score: selected,
    user,
    version,
    free_text: messageValue,
    listing_id,
    ...(listing_type && { listing_type }),
  };

  useEffect(() => {
    const isModalClosed = isFeedbackModalClosed();
    const seeingAds = localStorage.getItem('seeingAds');
    const seeingAdsFormatted: string[] = seeingAds
      ? (JSON.parse(seeingAds) as string[])
      : [];
    if (!seeingAdsFormatted.includes(reference) && !isModalClosed) {
      const updatedValue = [...seeingAdsFormatted, reference];
      localStorage.setItem('seeingAds', JSON.stringify(updatedValue));
    }
  }, [reference]);

  useEffect(() => {
    const isModalClosed = isFeedbackModalClosed();
    const seeingAds = localStorage.getItem('seeingAds');
    const seeingAdsFormatted: string[] = seeingAds
      ? (JSON.parse(seeingAds) as string[])
      : [];
    if (isModalClosed) {
      localStorage.removeItem('seeingAds');
      setVisible(false);
      return;
    }
    if (seeingAdsFormatted.length >= 3) {
      setVisible(true);
      return;
    }
    setVisible(true);
  }, []);

  const handleSelect = (score: number) => {
    setSelected(score);
  };

  const onNext = () => {
    if (!selected) {
      setError(true);
    } else {
      setNextScreen(true);
    }
  };

  const submitSurvey = async (data: ISurveyData) => {
    try {
      await fetch(urlSurvey, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.error('Error submitting survey:', error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setMessageValue(e.target.value);
  };

  const handleClose = (onFinish?: boolean) => {
    setVisible(false);
    const expirationDate = dayjs().add(30, 'day').toISOString();
    setCookie(cookieName, 'true', expirationDate);
    localStorage.removeItem('seeingAds');
    if (!onFinish) {
      submitSurvey(surveyData).catch((error) => {
        console.error('Error submitting survey:', error);
      });
    }
  };

  const handleFinish = async () => {
    setIsSubmitting(true);

    try {
      if (updateFeedback) {
        await updateFeedback({
          codigoReserva: reference,
          feedback: {
            score: selected === -1 ? 0 : selected,
            message: messageValue,
          },
        });
      }
    } catch (error) {
      console.error('Error submitting feedback:', error);
    }
    try {
      await submitSurvey(surveyData);
    } catch (error) {
      console.error('Error submitting survey:', error);
    }

    setFinish(true);
    setIsSubmitting(false);
    localStorage.removeItem('seeingAds');
    const expirationDate = dayjs().add(30, 'day').toISOString();
    setCookie(cookieName, 'true', expirationDate);
  };

  return {
    visible,
    selected,
    onError,
    nextScreen,
    finish,
    messageValue,
    handleSelect,
    onNext,
    handleFinish,
    handleChange,
    handleClose,
    isSubmitting,
  };
};

export default useFeedbackAd;
