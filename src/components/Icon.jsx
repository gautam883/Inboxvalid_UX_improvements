import { FolderSearch } from 'lucide-react';

const paths = {
  home: 'M2 11 12 2l10 9M4 10v12h16V10',
  bulkDeliverability: 'M20.95 11A9.5 9.5 0 1 0 11 21M2 11.5h18.5M11.5 2C7 7 7 16 11.5 21M11.5 2c2.5 2.8 3.5 6 3.5 9.5M13 16.5l5-2.5 5 2.5-5 2.5-5-2.5ZM13 20l5 2.5 5-2.5',
  bulkMail: 'M7 3h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM5 6l8.5 5L22 6M1.5 8v10a2 2 0 0 0 2 2H18',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm-2 3 10 7 10-7',
  search: 'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  globe: 'M2 12h20M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z',
  user: 'M21 22v-3a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v3M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 8-3 10h18c0-2-3-3-3-10ZM10 22h4',
  clock: 'M12 6v6l4 2M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z',
  report: 'M5 2h9l6 6v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm9 0v7h6M7 18v-3m5 3v-6m5 6v-2',
  layers: 'm12 2 11 5.5L12 13 1 7.5 12 2ZM1 12l11 5.5L23 12M1 17l11 5.5L23 17',
  team: 'M2 22v-3a4 4 0 0 1 4-4h7a4 4 0 0 1 4 4v3m5 0v-3a4 4 0 0 0-3-4m-2-13a4 4 0 0 1 0 8M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  key: 'M14 10 22 2m-5 5 4 4M14 10l-4 4m2 3a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z',
  card: 'M3 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM1 10h22',
  help: 'M9 8a3 3 0 1 1 3 3v2m0 4h.01M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z',
  panelCollapse: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm4 0v18m7-12-3 3 3 3',
  panelExpand: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm4 0v18m5-12 3 3-3 3',
  logout: 'M9 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h5m7-5 5-5-5-5m5 5H8',
  bolt: 'm13 2-9 11h7l-1 9 10-12h-7l1-8Z',
  moon: 'M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10Z',
  close: 'm6 6 12 12M18 6 6 18',
  chat: 'M4 4h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3 6h.01m5 0h.01m5 0h.01',
};

export default function Icon({ name }) {
  if (name === 'bulkFinder') {
    return <FolderSearch className="icon" size={16} aria-hidden="true" />;
  }

  return <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
