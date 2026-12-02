// بناء ثلاث اشياء
// type

interface NavType {
  id: number;
  item: string;
}

type NavItemType = {
  main: NavType[];
  contect: NavType[];
};

export const navItem: NavItemType = {
  main: [
    {
      id: Math.random(),
      item: "الرئيسية",
    },
    {
      id: Math.random(),
      item: "الاسعار",
    },
    {
      id: Math.random(),
      item: "من نحن",
    },
  ],
  contect: [
    {
        id: Math.random(),
        item: "اتصل بنا",
    }, 
    {
        id: Math.random(),
        item: "تسجيل الدخول"
    }
  ]
};
