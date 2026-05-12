import { createBrowserRouter } from 'react-router';
import { MobileShell } from './components/MobileShell';
import { HomePage } from './pages/HomePage';
import { RadarPage } from './pages/RadarPage';
import { ExecutePage } from './pages/ExecutePage';
import { SkillPage } from './pages/SkillPage';
import { CalendarPage } from './pages/CalendarPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MobileShell,
    children: [
      { index: true, Component: HomePage },
      { path: 'radar', Component: RadarPage },
      { path: 'execute', Component: ExecutePage },
      { path: 'skill', Component: SkillPage },
      { path: 'calendar', Component: CalendarPage },
    ],
  },
]);
