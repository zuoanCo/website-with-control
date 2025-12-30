import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Nav, Button } from '@douyinfe/semi-ui';
import { IconHome, IconInfoCircle, IconMoon, IconSun } from '@douyinfe/semi-icons';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../store/features/themeSlice';

const AppLayout = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const isDark = useSelector((state) => state.theme.isDark);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div>
      <Nav mode="horizontal">
        <Link to="/">
          <Nav.Item itemKey="home" text={t('home')} icon={<IconHome />} />
        </Link>
        <Link to="/about">
          <Nav.Item itemKey="about" text={t('about')} icon={<IconInfoCircle />} />
        </Link>
        <Nav.Footer>
          <Button
            theme="borderless"
            icon={isDark ? <IconSun /> : <IconMoon />}
            onClick={() => dispatch(toggleTheme())}
          />
          <Button onClick={() => changeLanguage('zh')}>中文</Button>
          <Button onClick={() => changeLanguage('en')}>English</Button>
          <Link to="/login">
            <Button>登录</Button>
          </Link>
        </Nav.Footer>
      </Nav>
      <div style={{ padding: 20 }}>
        <Outlet />
      </div>
    </div>
  );
};

export default AppLayout;
