const PATHS = {
  home: <path d="M3 11L12 3.5L21 11V20.5H14.5V14.5H9.5V20.5H3Z" />,
  course: <path d="M12 6C10 4.2 7 3.8 3 4.2V18.5C7 18 10 18.6 12 20.5C14 18.6 17 18 21 18.5V4.2C17 3.8 14 4.2 12 6ZM12 6V20.5" />,
  lab: <><circle cx="5" cy="6" r="2.5" /><circle cx="5" cy="18" r="2.5" /><circle cx="19" cy="12" r="2.5" /><path d="M7.3 7L16.7 11M7.3 17L16.7 13" /></>,
  maths: <path d="M4 7H11M7.5 3.5V10.500M13.5 7H20.500M5 14.500L10 19.500M10 14.500L5 19.500M13.5 15.200H20.500M13.5 19H20.5" />,
  gym: <path d="M3 9.5V14.5M6.5 6.5V17.5M17.5 6.5V17.5M21 9.5V14.5M6.5 12H17.5" />,
  code: <path d="M8 7L3 12L8 17M16 7L21 12L16 17" />,
  talk: <path d="M4 4.5H20V16H12L7 20.5V16H4Z" />,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></>,
  close: <path d="M5 5L19 19M19 5L5 19" />,
  mic: <path d="M9 6A3 3 0 0 1 15 6V11A3 3 0 0 1 9 11ZM5 11A7 7 0 0 0 19 11M12 18V21.5" />
};
export default function Icon({ name }) {
  return <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">{PATHS[name]}</svg>;
}
