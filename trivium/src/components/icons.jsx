import {
  ArrowLeft, Bell, BookOpen, Calculator, CalendarCheck, CalendarDays, Check, ChevronLeft, ChevronRight, CircleUserRound,
  ClipboardCheck, ClipboardList, Clock, Cloud, FileText, Flame, FlaskConical, FolderKanban, Gamepad2, Globe,
  GraduationCap, Heading2, Image, Languages, Laptop, LayoutGrid, Library, List, ListChecks, Lock,
  LogOut, Medal, Menu, Microscope, Moon, Music, NotebookPen, NotebookText, Palette, Pencil,
  Play, Plus, Presentation, RefreshCw, School, ScrollText, Settings, ShieldCheck, SlidersHorizontal, Sparkles,
  StickyNote, Sun, Trash2, TrendingUp, Trophy, Type, User, Users, X, Zap
} from 'lucide-react'

function criarIcone(Base, padroes) {
  return function Icone(props) {
    return <Base size={20} strokeWidth={1.8} aria-hidden="true" {...padroes} {...props} />
  }
}

export const IconArrowLeft = criarIcone(ArrowLeft)
export const IconAward = criarIcone(Medal)
export const IconBell = criarIcone(Bell)
export const IconBook = criarIcone(NotebookText)
export const IconBookOpen = criarIcone(BookOpen)
export const IconCalculator = criarIcone(Calculator)
export const IconCalendar = criarIcone(CalendarDays)
export const IconCalendarCheck = criarIcone(CalendarCheck)
export const IconCard = criarIcone(StickyNote)
export const IconChalkboard = criarIcone(Presentation)
export const IconCheck = criarIcone(Check)
export const IconChecklist = criarIcone(ListChecks)
export const IconChevronLeft = criarIcone(ChevronLeft)
export const IconChevronRight = criarIcone(ChevronRight)
export const IconClipboard = criarIcone(ClipboardList)
export const IconClipboardCheck = criarIcone(ClipboardCheck)
export const IconClock = criarIcone(Clock)
export const IconCloud = criarIcone(Cloud)
export const IconEdit = criarIcone(Pencil)
export const IconFile = criarIcone(FileText)
export const IconFlame = criarIcone(Flame)
export const IconFlask = criarIcone(FlaskConical)
export const IconFolder = criarIcone(FolderKanban)
export const IconGamepad = criarIcone(Gamepad2)
export const IconGlobe = criarIcone(Globe)
export const IconGraduation = criarIcone(GraduationCap)
export const IconGrid = criarIcone(LayoutGrid)
export const IconHeading = criarIcone(Heading2)
export const IconImage = criarIcone(Image)
export const IconLanguages = criarIcone(Languages)
export const IconLaptop = criarIcone(Laptop)
export const IconLibrary = criarIcone(Library)
export const IconList = criarIcone(List)
export const IconLock = criarIcone(Lock)
export const IconLogout = criarIcone(LogOut)
export const IconMenu = criarIcone(Menu)
export const IconMicroscope = criarIcone(Microscope)
export const IconMoon = criarIcone(Moon)
export const IconMusic = criarIcone(Music)
export const IconNotebookPen = criarIcone(NotebookPen)
export const IconPalette = criarIcone(Palette)
export const IconPlay = criarIcone(Play, { fill: 'currentColor' })
export const IconPlus = criarIcone(Plus)
export const IconRefresh = criarIcone(RefreshCw)
export const IconSchool = criarIcone(School)
export const IconScroll = criarIcone(ScrollText)
export const IconSettings = criarIcone(Settings)
export const IconShield = criarIcone(ShieldCheck)
export const IconSliders = criarIcone(SlidersHorizontal)
export const IconSparkles = criarIcone(Sparkles)
export const IconSun = criarIcone(Sun)
export const IconText = criarIcone(Type)
export const IconTrash = criarIcone(Trash2)
export const IconTrending = criarIcone(TrendingUp)
export const IconTrophy = criarIcone(Trophy)
export const IconUser = criarIcone(User)
export const IconUserCircle = criarIcone(CircleUserRound)
export const IconUsers = criarIcone(Users)
export const IconX = criarIcone(X)
export const IconZap = criarIcone(Zap)
