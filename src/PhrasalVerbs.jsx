import React, { useState, useMemo, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Bookmark,
  BookmarkCheck,
  Eye,
  EyeOff,
  Search,
  Filter,
  Volume2,
  Sparkles,
  BookOpen,
  Target,
  Zap,
  Shuffle,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────
// 데이터: 영어 회화 빈출 구동사 300개+. 동사별로 묶음.
// ─────────────────────────────────────────────────────────────────────
const PHRASAL_VERBS = [
  // ═══ GET (만능 동사 1위. 상태 변화) ════════════════════════════════
  { id: "get-up", verb: "get", phrase: "get up", kr: "일어나다 (잠자리에서)", nuance: "아침에 침대에서 몸을 세우는 행위. wake up(잠에서 깸)과 다름.", ex: "I usually get up around 7.", exKr: "보통 7시쯤 일어나.", level: 1, tag: ["일상"] },
  { id: "get-on", verb: "get", phrase: "get on", kr: "(버스·기차에) 타다 / 잘 지내다", nuance: "큰 교통수단에 올라타기. 또는 사람과 사이가 좋다(주로 영국).", ex: "How are you getting on with your new boss?", exKr: "새 상사랑 잘 지내?", level: 1, tag: ["일상", "관계"] },
  { id: "get-off", verb: "get", phrase: "get off", kr: "(차에서) 내리다 / 퇴근하다", nuance: "교통수단에서 내릴 때, 또는 일에서 빠져나올 때.", ex: "What time do you get off work?", exKr: "몇 시에 퇴근해?", level: 1, tag: ["일상", "직장"] },
  { id: "get-in", verb: "get", phrase: "get in", kr: "(차·작은 공간에) 타다 / 도착하다", nuance: "택시·승용차는 get in, 버스·기차는 get on. 비행기 도착 시각에도 씀.", ex: "What time does your flight get in?", exKr: "비행기 몇 시에 도착해?", level: 1, tag: ["일상", "여행"] },
  { id: "get-out", verb: "get", phrase: "get out", kr: "나가다 / 빠져나오다", nuance: "공간이나 상황에서 빠져나오는 강한 뉘앙스.", ex: "I need to get out of this meeting.", exKr: "이 회의에서 빠져나와야 해.", level: 1, tag: ["직장"] },
  { id: "get-along", verb: "get", phrase: "get along (with)", kr: "~와 잘 지내다", nuance: "사람·동료와의 관계가 무난하게 굴러간다는 표현.", ex: "Do you get along with your coworkers?", exKr: "동료들이랑 잘 지내?", level: 2, tag: ["관계", "직장"] },
  { id: "get-over", verb: "get", phrase: "get over", kr: "극복하다 / 잊다", nuance: "감기·이별·실패를 넘어선다는 그림. 시간이 약인 일에 자주.", ex: "It took me months to get over the breakup.", exKr: "이별 극복하는 데 몇 달 걸렸어.", level: 2, tag: ["감정"] },
  { id: "get-back", verb: "get", phrase: "get back (to)", kr: "돌아가다 / 나중에 답하다", nuance: "Let me get back to you = 나중에 다시 연락드릴게요. 비즈니스 단골.", ex: "I will get back to you by Friday.", exKr: "금요일까지 답 드릴게요.", level: 2, tag: ["직장", "이메일"] },
  { id: "get-through", verb: "get", phrase: "get through", kr: "(힘든 일을) 견뎌내다 / 통화 연결되다", nuance: "터널을 뚫고 지나가는 이미지. 시험·힘든 시기 등.", ex: "I do not know how I got through that week.", exKr: "그 한 주를 어떻게 버텼는지 모르겠어.", level: 2, tag: ["감정"] },
  { id: "get-rid-of", verb: "get", phrase: "get rid of", kr: "없애다 / 처분하다", nuance: "귀찮은 것·물건·사람을 떨쳐내다. throw away보다 더 광범위.", ex: "I need to get rid of these old clothes.", exKr: "이 헌 옷들 좀 처분해야 해.", level: 2, tag: ["일상"] },
  { id: "get-into", verb: "get", phrase: "get into", kr: "(취미·활동에) 빠지다 / 들어가다", nuance: "요즘 ~에 푹 빠졌어 할 때 회화에서 가장 자연스러움.", ex: "I am really getting into pickleball lately.", exKr: "요즘 피클볼에 푹 빠졌어.", level: 2, tag: ["취미"] },
  { id: "get-away", verb: "get", phrase: "get away", kr: "(잠시) 떠나다 / 도망치다", nuance: "일상에서 벗어나 잠깐 여행 가는 뉘앙스가 강함.", ex: "I just need to get away for a weekend.", exKr: "주말만이라도 어디 좀 떠나고 싶어.", level: 2, tag: ["여행"] },
  { id: "get-around", verb: "get", phrase: "get around", kr: "돌아다니다 / 회피하다", nuance: "도시·동네를 이동하기. 또는 규칙·문제를 우회.", ex: "It is easy to get around Tokyo by subway.", exKr: "도쿄는 지하철로 다니기 편해.", level: 2, tag: ["여행"] },
  { id: "get-by", verb: "get", phrase: "get by", kr: "그럭저럭 살아가다 / 버티다", nuance: "돈·자원이 빠듯해도 어떻게든 해 나간다는 뉘앙스.", ex: "I can get by on $2000 a month.", exKr: "월 2천 달러로 그럭저럭 살아.", level: 2, tag: ["일상"] },
  { id: "get-together", verb: "get", phrase: "get together", kr: "모이다 / 만나다", nuance: "친구·가족이 한자리에 모이는 캐주얼 표현.", ex: "Let us get together next weekend.", exKr: "다음 주말에 한번 모이자.", level: 1, tag: ["관계"] },
  { id: "get-ahead", verb: "get", phrase: "get ahead", kr: "앞서가다 / 출세하다", nuance: "직장·인생에서 남보다 앞서 나가는 뉘앙스.", ex: "She works hard to get ahead at work.", exKr: "걘 직장에서 앞서가려고 열심히 일해.", level: 2, tag: ["직장"] },
  { id: "get-along-without", verb: "get", phrase: "get by without", kr: "~ 없이도 살다", nuance: "특정 물건·사람 없이도 그럭저럭 지낸다는 표현.", ex: "I cannot get by without coffee.", exKr: "커피 없이는 못 살아.", level: 2, tag: ["일상"] },

  // ═══ TAKE (받아들이고, 갖고 가고, 시간이 걸림) ═════════════════════
  { id: "take-off", verb: "take", phrase: "take off", kr: "(옷) 벗다 / 이륙하다 / 인기 끌다", nuance: "의외로 의미가 셋. 사업이 뜨다라고 할 때도.", ex: "His startup really took off last year.", exKr: "걔 스타트업 작년에 진짜 떴어.", level: 1, tag: ["직장", "일상"] },
  { id: "take-on", verb: "take", phrase: "take on", kr: "(일·책임을) 떠맡다", nuance: "추가 업무·도전을 어깨에 짊어진다는 뉘앙스.", ex: "I cannot take on any more projects.", exKr: "더 이상 프로젝트 못 맡아.", level: 2, tag: ["직장"] },
  { id: "take-out", verb: "take", phrase: "take out", kr: "꺼내다 / 데리고 나가다 / 포장", nuance: "Can I take you out?은 데이트 신청.", ex: "Let me take you out for dinner.", exKr: "내가 저녁 사줄게.", level: 1, tag: ["일상", "관계"] },
  { id: "take-over", verb: "take", phrase: "take over", kr: "인수하다 / 넘겨받다", nuance: "회사·일·운전대를 넘겨받는다는 그림.", ex: "Can you take over while I grab coffee?", exKr: "커피 사 올 동안 좀 봐줄래?", level: 2, tag: ["직장"] },
  { id: "take-up", verb: "take", phrase: "take up", kr: "(취미를) 시작하다 / (공간을) 차지", nuance: "새 취미 입문할 때 take up yoga처럼.", ex: "I took up running during the pandemic.", exKr: "팬데믹 때 러닝 시작했어.", level: 2, tag: ["취미"] },
  { id: "take-care-of", verb: "take", phrase: "take care of", kr: "돌보다 / 처리하다", nuance: "사람을 돌보거나 일을 알아서 처리하는 만능 표현.", ex: "Do not worry, I will take care of it.", exKr: "걱정 마, 내가 처리할게.", level: 1, tag: ["직장", "관계"] },
  { id: "take-back", verb: "take", phrase: "take back", kr: "(말을) 취소하다 / 반품하다", nuance: "실언을 주워 담을 때 I take it back!", ex: "I take back what I said. You were right.", exKr: "방금 한 말 취소. 네 말이 맞았어.", level: 2, tag: ["관계"] },
  { id: "take-after", verb: "take", phrase: "take after", kr: "(부모를) 닮다", nuance: "외모·성격을 부모·친척에게서 물려받았을 때만.", ex: "She really takes after her mother.", exKr: "걘 진짜 엄마 닮았어.", level: 2, tag: ["관계"] },
  { id: "take-it-easy", verb: "take", phrase: "take it easy", kr: "진정해 / 쉬엄쉬엄해", nuance: "흥분 가라앉혀 또는 작별 인사로도. 캐주얼.", ex: "Take it easy this weekend.", exKr: "이번 주말 푹 쉬어.", level: 1, tag: ["관계", "감정"] },
  { id: "take-down", verb: "take", phrase: "take down", kr: "(글·게시물을) 내리다 / 적다", nuance: "SNS 글 내리기 + 메모 받아 적기.", ex: "Can you take down his number?", exKr: "걔 번호 좀 적어줄래?", level: 2, tag: ["직장"] },
  { id: "take-in", verb: "take", phrase: "take in", kr: "이해하다 / (정보를) 흡수하다", nuance: "한꺼번에 너무 많아 머리가 안 따라갈 때 too much to take in.", ex: "It is a lot to take in.", exKr: "한꺼번에 받아들이기엔 너무 많아.", level: 2, tag: ["감정"] },
  { id: "take-apart", verb: "take", phrase: "take apart", kr: "분해하다", nuance: "기계·물건을 부품 단위로 뜯어내는 그림.", ex: "He took the radio apart.", exKr: "걔가 라디오를 분해했어.", level: 2, tag: ["일상"] },
  { id: "take-place", verb: "take", phrase: "take place", kr: "(행사가) 열리다 / 일어나다", nuance: "이벤트·사건이 발생함. happen의 격식 버전.", ex: "The wedding will take place in May.", exKr: "결혼식은 5월에 열려.", level: 2, tag: ["일상"] },

  // ═══ PUT ═══════════════════════════════════════════════════════════
  { id: "put-on", verb: "put", phrase: "put on", kr: "(옷) 입다 / (살이) 찌다", nuance: "wear는 입은 상태, put on은 입는 동작.", ex: "I have put on a few pounds.", exKr: "살 좀 쪘어.", level: 1, tag: ["일상"] },
  { id: "put-off", verb: "put", phrase: "put off", kr: "미루다 / 정 떨어지게 하다", nuance: "약속을 뒤로 미룸. delay보다 회화적.", ex: "Let us not put it off any longer.", exKr: "더는 미루지 말자.", level: 2, tag: ["직장"] },
  { id: "put-up-with", verb: "put", phrase: "put up with", kr: "참다 / 견디다", nuance: "짜증 나는 사람·상황을 억지로 견딜 때.", ex: "I cannot put up with this noise.", exKr: "이 소음 더는 못 참겠어.", level: 2, tag: ["감정"] },
  { id: "put-down", verb: "put", phrase: "put down", kr: "내려놓다 / 깎아내리다", nuance: "물리적으로 내려놓거나 사람을 말로 깎아내릴 때.", ex: "Stop putting yourself down.", exKr: "자책 좀 그만해.", level: 2, tag: ["관계", "감정"] },
  { id: "put-together", verb: "put", phrase: "put together", kr: "조립하다 / 준비하다", nuance: "가구 조립 + 발표자료를 엮어 만들다.", ex: "I put together a quick presentation.", exKr: "간단한 발표자료 만들었어.", level: 2, tag: ["직장"] },
  { id: "put-out", verb: "put", phrase: "put out", kr: "(불을) 끄다 / 발표하다", nuance: "담배·산불 끄기 + 회사가 제품·앨범을 내놓을 때.", ex: "They put out a new album last month.", exKr: "걔네 지난달에 새 앨범 냈어.", level: 2, tag: ["일상"] },
  { id: "put-away", verb: "put", phrase: "put away", kr: "치우다 / 정리하다", nuance: "쓰던 물건을 제자리에 갖다 놓는 그림.", ex: "Put your toys away.", exKr: "장난감 좀 치워.", level: 1, tag: ["일상"] },
  { id: "put-up", verb: "put", phrase: "put up", kr: "(포스터 등을) 붙이다 / 재워주다", nuance: "벽에 붙이기 + 손님을 재워주는 뜻도.", ex: "Can you put me up for the night?", exKr: "오늘 밤 좀 재워줄 수 있어?", level: 2, tag: ["관계"] },
  { id: "put-back", verb: "put", phrase: "put back", kr: "제자리에 두다", nuance: "쓰고 난 물건을 원래 자리로.", ex: "Put the book back where you found it.", exKr: "책 원래 자리에 갖다 둬.", level: 1, tag: ["일상"] },
  { id: "put-aside", verb: "put", phrase: "put aside", kr: "따로 두다 / 미뤄두다", nuance: "돈을 저축하거나 감정·문제를 잠시 접어두는 두 의미.", ex: "I put aside $500 every month.", exKr: "매달 500달러씩 저축해.", level: 2, tag: ["일상"] },
  { id: "put-through", verb: "put", phrase: "put through", kr: "(전화를) 연결해주다 / 겪게 하다", nuance: "전화 돌려주기 + 누구를 힘들게 하다 두 뜻.", ex: "Could you put me through to Sarah?", exKr: "사라한테 연결해 주실래요?", level: 2, tag: ["직장"] },
  { id: "put-forward", verb: "put", phrase: "put forward", kr: "(의견을) 제시하다", nuance: "회의에서 아이디어·제안을 내놓을 때.", ex: "She put forward an interesting idea.", exKr: "걔가 흥미로운 의견 냈어.", level: 2, tag: ["직장"] },

  // ═══ COME ══════════════════════════════════════════════════════════
  { id: "come-on", verb: "come", phrase: "come on", kr: "어서 / 그러지마 / 시작되다", nuance: "재촉, 격려, 또는 의심. 톤에 따라 의미 달라짐.", ex: "Come on, you can do it!", exKr: "야 할 수 있어, 힘내!", level: 1, tag: ["감정"] },
  { id: "come-up", verb: "come", phrase: "come up", kr: "(일이) 생기다 / 다가오다", nuance: "Something came up은 약속 취소 멘트 1순위.", ex: "Sorry, something came up at work.", exKr: "미안, 일이 좀 생겼어.", level: 2, tag: ["직장"] },
  { id: "come-up-with", verb: "come", phrase: "come up with", kr: "(아이디어를) 떠올리다", nuance: "think of보다 회화에서 훨씬 자연스러움.", ex: "Who came up with this idea?", exKr: "이거 누가 생각해 낸 거야?", level: 2, tag: ["직장"] },
  { id: "come-over", verb: "come", phrase: "come over", kr: "(우리 집에) 놀러 오다", nuance: "우리 집으로 오는 것. 화자 기준의 위치 이동.", ex: "Wanna come over tonight?", exKr: "오늘 밤 우리 집 올래?", level: 1, tag: ["관계"] },
  { id: "come-across", verb: "come", phrase: "come across", kr: "우연히 마주치다 / ~처럼 보이다", nuance: "물건·기사 우연히 발견. 또는 인상.", ex: "I came across an interesting article.", exKr: "흥미로운 기사 하나 발견했어.", level: 2, tag: ["일상"] },
  { id: "come-back", verb: "come", phrase: "come back", kr: "돌아오다", nuance: "단순히 왔다 다시 옴. return의 캐주얼.", ex: "When are you coming back?", exKr: "언제 돌아와?", level: 1, tag: ["일상"] },
  { id: "come-down-with", verb: "come", phrase: "come down with", kr: "(병에) 걸리다", nuance: "감기·독감 같은 가벼운 병에. 뭔가 걸리는 거 같아.", ex: "I think I am coming down with a cold.", exKr: "감기 걸리는 거 같아.", level: 2, tag: ["건강"] },
  { id: "come-along", verb: "come", phrase: "come along", kr: "같이 가다 / 진행되다", nuance: "How is it coming along?은 진행 상황 묻기 단골.", ex: "How is the project coming along?", exKr: "프로젝트 잘 되고 있어?", level: 2, tag: ["직장"] },
  { id: "come-out", verb: "come", phrase: "come out", kr: "나오다 / 출시되다 / 커밍아웃", nuance: "영화 개봉, 책 출간, 또는 성정체성 공개.", ex: "When does the movie come out?", exKr: "그 영화 언제 나와?", level: 1, tag: ["일상"] },
  { id: "come-in", verb: "come", phrase: "come in", kr: "들어오다 / 도착하다", nuance: "Come in!은 노크에 답하는 들어와요.", ex: "Come in, the door is open.", exKr: "들어와, 문 열려 있어.", level: 1, tag: ["일상"] },
  { id: "come-off", verb: "come", phrase: "come off", kr: "떨어지다 / 벗겨지다", nuance: "단추가 떨어지거나, 페인트가 벗겨질 때.", ex: "The handle came off.", exKr: "손잡이 떨어졌어.", level: 2, tag: ["일상"] },
  { id: "come-around", verb: "come", phrase: "come around", kr: "마음을 바꾸다 / 들르다", nuance: "반대하다가 결국 동의하게 됨. 또는 가볍게 들름.", ex: "She will come around eventually.", exKr: "걔도 결국엔 마음 바뀔 거야.", level: 2, tag: ["관계"] },
  { id: "come-through", verb: "come", phrase: "come through", kr: "약속을 지키다 / 해내다", nuance: "기대를 저버리지 않고 결과를 만들어냈다는 칭찬.", ex: "Thanks for coming through for me.", exKr: "약속 지켜줘서 고마워.", level: 2, tag: ["관계"] },
  { id: "come-apart", verb: "come", phrase: "come apart", kr: "부서지다 / 분리되다", nuance: "물건이 와르르 분해되는 그림.", ex: "The chair came apart in my hands.", exKr: "의자가 손에서 부서졌어.", level: 2, tag: ["일상"] },

  // ═══ GO ════════════════════════════════════════════════════════════
  { id: "go-on", verb: "go", phrase: "go on", kr: "계속하다 / 일어나다", nuance: "What is going on?은 회화 최빈출.", ex: "What is going on here?", exKr: "여기 무슨 일이야?", level: 1, tag: ["일상"] },
  { id: "go-off", verb: "go", phrase: "go off", kr: "(알람·총이) 울리다 / 화내다", nuance: "알람, 폭탄, 또는 go off on someone = 폭발.", ex: "My alarm did not go off this morning.", exKr: "오늘 아침 알람이 안 울렸어.", level: 2, tag: ["일상"] },
  { id: "go-out", verb: "go", phrase: "go out", kr: "외출하다 / 사귀다", nuance: "Are you going out with him?은 걔랑 사귀어?", ex: "We have been going out for two months.", exKr: "우리 사귄 지 두 달 됐어.", level: 1, tag: ["관계"] },
  { id: "go-over", verb: "go", phrase: "go over", kr: "검토하다 / 복습하다", nuance: "서류·내용을 차근차근 살펴봄. review의 회화 버전.", ex: "Let us go over the numbers again.", exKr: "숫자 다시 한번 검토해 보자.", level: 2, tag: ["직장"] },
  { id: "go-through", verb: "go", phrase: "go through", kr: "겪다 / 살펴보다", nuance: "힘든 시기를 통과 + 자료를 처음부터 끝까지 훑음.", ex: "She is going through a tough time.", exKr: "걔 요즘 힘들어.", level: 2, tag: ["감정"] },
  { id: "go-ahead", verb: "go", phrase: "go ahead", kr: "(먼저) 진행하다", nuance: "Go ahead는 먼저 하세요/말씀하세요 양보.", ex: "Go ahead, I am listening.", exKr: "말해, 듣고 있어.", level: 1, tag: ["관계"] },
  { id: "go-for", verb: "go", phrase: "go for it", kr: "한번 해봐 / 도전해", nuance: "망설이는 사람 등 떠밀어 줄 때 응원 멘트.", ex: "If you want it, just go for it!", exKr: "원하면 그냥 도전해!", level: 2, tag: ["감정"] },
  { id: "go-back", verb: "go", phrase: "go back", kr: "돌아가다", nuance: "come back과 달리 다른 곳으로 돌아감.", ex: "I need to go back to the office.", exKr: "사무실로 돌아가야 해.", level: 1, tag: ["일상"] },
  { id: "go-down", verb: "go", phrase: "go down", kr: "(가격·온도가) 떨어지다 / 일어나다", nuance: "수치 하락 + What is going down?은 무슨 일이야?", ex: "Prices are going down.", exKr: "가격이 떨어지고 있어.", level: 1, tag: ["일상"] },
  { id: "go-up", verb: "go", phrase: "go up", kr: "(가격이) 오르다", nuance: "수치·가격 상승. rise의 회화 버전.", ex: "Rent keeps going up.", exKr: "월세가 계속 오르네.", level: 1, tag: ["일상"] },
  { id: "go-without", verb: "go", phrase: "go without", kr: "~ 없이 지내다", nuance: "필수품 없이 버틴다는 표현.", ex: "I cannot go without my morning coffee.", exKr: "아침 커피 없이는 못 살아.", level: 2, tag: ["일상"] },
  { id: "go-by", verb: "go", phrase: "go by", kr: "(시간이) 지나가다", nuance: "Time goes by so fast = 시간 진짜 빨리 가.", ex: "Time really goes by fast.", exKr: "시간 진짜 빨리 가네.", level: 1, tag: ["일상"] },
  { id: "go-along-with", verb: "go", phrase: "go along with", kr: "동의하다 / 따라가다", nuance: "내키진 않아도 일단 따라간다는 뉘앙스.", ex: "I will go along with whatever you decide.", exKr: "네가 정하는 대로 따를게.", level: 2, tag: ["관계"] },
  { id: "go-after", verb: "go", phrase: "go after", kr: "쫓다 / 추구하다", nuance: "꿈·목표·사람을 적극적으로 추구.", ex: "Go after what you want.", exKr: "원하는 거 적극적으로 쫓아가.", level: 2, tag: ["감정"] },

  // ═══ LOOK ══════════════════════════════════════════════════════════
  { id: "look-up", verb: "look", phrase: "look up", kr: "(정보를) 찾아보다", nuance: "사전·구글에서 검색. Let me look it up.", ex: "Let me look that up real quick.", exKr: "잠깐 찾아볼게.", level: 1, tag: ["일상"] },
  { id: "look-for", verb: "look", phrase: "look for", kr: "찾다 / 구하다", nuance: "잃어버린 것·구직 등 찾는 중.", ex: "I am looking for a new apartment.", exKr: "새 집 알아보고 있어.", level: 1, tag: ["일상"] },
  { id: "look-after", verb: "look", phrase: "look after", kr: "돌보다", nuance: "take care of와 거의 동의어. 영국에서 더 흔함.", ex: "Can you look after my dog?", exKr: "우리 강아지 좀 봐줄래?", level: 2, tag: ["관계"] },
  { id: "look-into", verb: "look", phrase: "look into", kr: "조사하다 / 알아보다", nuance: "문제·사건을 파고들어 본다는 비즈니스 단골.", ex: "I will look into it and get back to you.", exKr: "알아보고 다시 연락드릴게요.", level: 2, tag: ["직장"] },
  { id: "look-forward-to", verb: "look", phrase: "look forward to", kr: "기대하다", nuance: "뒤에 동명사(-ing). 이메일 끝에 단골.", ex: "I am looking forward to the trip.", exKr: "여행 기대돼.", level: 2, tag: ["감정", "이메일"] },
  { id: "look-out", verb: "look", phrase: "look out", kr: "조심해!", nuance: "Watch out!과 동의어. 위험 경고.", ex: "Look out! There is a car!", exKr: "조심해! 차 와!", level: 1, tag: ["일상"] },
  { id: "look-down-on", verb: "look", phrase: "look down on", kr: "깔보다", nuance: "글자 그대로 내려다본다는 그림. 부정.", ex: "Do not look down on people.", exKr: "사람 함부로 깔보지 마.", level: 2, tag: ["관계"] },
  { id: "look-up-to", verb: "look", phrase: "look up to", kr: "존경하다", nuance: "look down on의 반대. 올려다본다는 그림.", ex: "I really look up to my older sister.", exKr: "난 우리 누나 정말 존경해.", level: 2, tag: ["관계"] },
  { id: "look-over", verb: "look", phrase: "look over", kr: "훑어보다", nuance: "꼼꼼히가 아닌 가볍게 한 번 훑는 느낌.", ex: "Can you look over my essay?", exKr: "내 에세이 한번 봐줄래?", level: 2, tag: ["직장"] },
  { id: "look-around", verb: "look", phrase: "look around", kr: "둘러보다", nuance: "가게·집·동네를 구경.", ex: "I am just looking around.", exKr: "그냥 둘러보는 중이에요.", level: 1, tag: ["일상"] },
  { id: "look-back", verb: "look", phrase: "look back", kr: "돌아보다 / 회상하다", nuance: "Looking back, I should have... 후회 표현.", ex: "Looking back, I have no regrets.", exKr: "돌아보면 후회 없어.", level: 2, tag: ["감정"] },

  // ═══ TURN ══════════════════════════════════════════════════════════
  { id: "turn-on", verb: "turn", phrase: "turn on", kr: "켜다", nuance: "전등·TV·기기. switch on과 같음.", ex: "Can you turn on the AC?", exKr: "에어컨 좀 켜줄래?", level: 1, tag: ["일상"] },
  { id: "turn-off", verb: "turn", phrase: "turn off", kr: "끄다 / 정 떨어지게 하다", nuance: "기기 끄기 + 매너가 정 떨어져.", ex: "His attitude really turned me off.", exKr: "걔 태도 때문에 정 떨어졌어.", level: 1, tag: ["일상", "관계"] },
  { id: "turn-up", verb: "turn", phrase: "turn up", kr: "나타나다 / 소리 키우다", nuance: "안 올 줄 알았는데 갑자기 짠 하고 등장.", ex: "He turned up an hour late.", exKr: "걔 한 시간 늦게 나타났어.", level: 2, tag: ["관계"] },
  { id: "turn-down", verb: "turn", phrase: "turn down", kr: "거절하다 / 소리 줄이다", nuance: "제안·초대 거절 단골. reject보다 부드러움.", ex: "I had to turn down the job offer.", exKr: "그 일자리 거절했어.", level: 2, tag: ["직장"] },
  { id: "turn-out", verb: "turn", phrase: "turn out", kr: "~로 판명되다", nuance: "알고 보니 뉘앙스. 회화에서 정말 자주.", ex: "It turned out he was lying.", exKr: "알고 보니 거짓말이었어.", level: 2, tag: ["일상"] },
  { id: "turn-into", verb: "turn", phrase: "turn into", kr: "~로 변하다", nuance: "become의 회화 버전.", ex: "Our chat turned into a fight.", exKr: "대화가 싸움으로 번졌어.", level: 2, tag: ["감정"] },
  { id: "turn-around", verb: "turn", phrase: "turn around", kr: "돌아서다 / 회복시키다", nuance: "몸을 돌리거나 망해가던 사업을 살릴 때.", ex: "She turned the company around.", exKr: "걔가 회사를 살려놨어.", level: 2, tag: ["직장"] },
  { id: "turn-in", verb: "turn", phrase: "turn in", kr: "제출하다 / 자러 가다", nuance: "과제 제출 + I am gonna turn in = 잘게.", ex: "I need to turn in my report by 5.", exKr: "5시까지 보고서 내야 해.", level: 2, tag: ["직장"] },
  { id: "turn-over", verb: "turn", phrase: "turn over", kr: "뒤집다 / 넘기다", nuance: "팬케이크 뒤집기 + 사업·증거 넘기기.", ex: "Turn the page over.", exKr: "페이지 넘겨.", level: 2, tag: ["일상"] },

  // ═══ BREAK ═════════════════════════════════════════════════════════
  { id: "break-up", verb: "break", phrase: "break up", kr: "헤어지다 / 부수다", nuance: "연애 끝낼 때 1순위.", ex: "They broke up last week.", exKr: "걔네 지난주에 헤어졌어.", level: 1, tag: ["관계"] },
  { id: "break-down", verb: "break", phrase: "break down", kr: "고장 나다 / 무너지다(울다)", nuance: "기계 고장 + 감정적으로 무너져 우는 것.", ex: "My car broke down on the highway.", exKr: "고속도로에서 차 고장 났어.", level: 2, tag: ["일상"] },
  { id: "break-out", verb: "break", phrase: "break out", kr: "발생하다 / 뾰루지가 나다", nuance: "전쟁·화재 + 피부 트러블.", ex: "A fire broke out in the kitchen.", exKr: "주방에서 불이 났어.", level: 2, tag: ["일상"] },
  { id: "break-in", verb: "break", phrase: "break in", kr: "침입하다 / 길들이다", nuance: "도둑 침입 + 새 신발 길들이기.", ex: "Someone broke in last night.", exKr: "어젯밤 누가 침입했어.", level: 2, tag: ["일상"] },
  { id: "break-into", verb: "break", phrase: "break into", kr: "침입하다 / (분야에) 진출하다", nuance: "물리적 침입 + break into the industry.", ex: "She is trying to break into Hollywood.", exKr: "걘 할리우드 진출하려고 해.", level: 2, tag: ["직장"] },
  { id: "break-off", verb: "break", phrase: "break off", kr: "(관계를) 끊다 / 부러뜨리다", nuance: "약혼·계약을 끊거나 물건의 일부가 부러짐.", ex: "They broke off their engagement.", exKr: "걔네 약혼 깼어.", level: 2, tag: ["관계"] },
  { id: "break-through", verb: "break", phrase: "break through", kr: "돌파하다", nuance: "장벽·한계를 뚫고 나아감.", ex: "She broke through the glass ceiling.", exKr: "걔가 유리천장 뚫었어.", level: 2, tag: ["직장"] },

  // ═══ PICK ══════════════════════════════════════════════════════════
  { id: "pick-up", verb: "pick", phrase: "pick up", kr: "(차로) 데리러 가다 / 줍다 / 배우다", nuance: "회화 최빈출. 사람·물건·언어·습관 모두.", ex: "I will pick you up at 8.", exKr: "8시에 데리러 갈게.", level: 1, tag: ["일상"] },
  { id: "pick-out", verb: "pick", phrase: "pick out", kr: "고르다", nuance: "여러 개 중 골라내는 그림. choose의 회화.", ex: "Help me pick out a tie.", exKr: "넥타이 고르는 거 도와줘.", level: 2, tag: ["일상"] },
  { id: "pick-on", verb: "pick", phrase: "pick on", kr: "괴롭히다", nuance: "특정 사람만 콕 집어 놀리거나 못살게 굴 때.", ex: "Stop picking on your brother.", exKr: "동생 좀 그만 괴롭혀.", level: 2, tag: ["관계"] },
  { id: "pick-up-on", verb: "pick", phrase: "pick up on", kr: "눈치채다 / 알아차리다", nuance: "미묘한 감정·신호를 감지함.", ex: "She picked up on my mood right away.", exKr: "걔가 내 기분 바로 눈치챘어.", level: 2, tag: ["감정"] },

  // ═══ HANG ══════════════════════════════════════════════════════════
  { id: "hang-out", verb: "hang", phrase: "hang out", kr: "놀다 / 시간 보내다", nuance: "친구들과 특별한 목적 없이 어울림. 회화 1순위.", ex: "Wanna hang out this weekend?", exKr: "이번 주말에 놀래?", level: 1, tag: ["관계"] },
  { id: "hang-on", verb: "hang", phrase: "hang on", kr: "잠깐 기다려", nuance: "Hang on a sec은 잠깐만. hold on과 동의.", ex: "Hang on, I will grab my keys.", exKr: "잠깐, 열쇠 가져올게.", level: 1, tag: ["일상"] },
  { id: "hang-up", verb: "hang", phrase: "hang up", kr: "전화 끊다", nuance: "Do not hang up on me = 전화 끊지 마.", ex: "She hung up on me!", exKr: "걔가 내 전화 끊어버렸어!", level: 1, tag: ["관계"] },
  { id: "hang-in", verb: "hang", phrase: "hang in there", kr: "버텨 / 힘내", nuance: "힘든 시기에 응원 멘트로 단골.", ex: "Hang in there, it gets better.", exKr: "조금만 버텨, 나아질 거야.", level: 2, tag: ["감정"] },
  { id: "hang-around", verb: "hang", phrase: "hang around", kr: "어슬렁거리다 / 머물다", nuance: "특별히 하는 일 없이 그 자리에 있는 그림.", ex: "I will hang around till you finish.", exKr: "너 끝낼 때까지 여기 있을게.", level: 2, tag: ["관계"] },

  // ═══ RUN ═══════════════════════════════════════════════════════════
  { id: "run-into", verb: "run", phrase: "run into", kr: "우연히 마주치다", nuance: "길에서 아는 사람 갑자기 마주칠 때. bump into와 동의.", ex: "I ran into Sarah at the store.", exKr: "마트에서 우연히 사라 만났어.", level: 2, tag: ["관계"] },
  { id: "run-out", verb: "run", phrase: "run out (of)", kr: "다 떨어지다", nuance: "We ran out of milk = 우유 다 떨어졌어.", ex: "We are running out of time.", exKr: "시간 거의 다 됐어.", level: 1, tag: ["일상"] },
  { id: "run-by", verb: "run", phrase: "run by", kr: "(누구에게) 의견 물어보다", nuance: "Can I run something by you?는 회의 단골.", ex: "Can I run an idea by you?", exKr: "아이디어 하나 봐줄 수 있어?", level: 2, tag: ["직장"] },
  { id: "run-late", verb: "run", phrase: "run late", kr: "늦어지다", nuance: "I am running late는 지각 알림 1순위.", ex: "Sorry, I am running a bit late.", exKr: "미안, 좀 늦을 거 같아.", level: 1, tag: ["일상"] },
  { id: "run-over", verb: "run", phrase: "run over", kr: "(차로) 치다 / 시간 초과", nuance: "사고 + 회의가 예정 시간을 넘는 것.", ex: "The meeting ran over by 30 minutes.", exKr: "회의가 30분 넘게 길어졌어.", level: 2, tag: ["직장"] },
  { id: "run-away", verb: "run", phrase: "run away", kr: "도망가다", nuance: "글자 그대로 달아나다 + 비유적 회피.", ex: "He ran away from his problems.", exKr: "걘 문제로부터 도망쳤어.", level: 1, tag: ["감정"] },
  { id: "run-through", verb: "run", phrase: "run through", kr: "리허설하다 / 빠르게 살펴보다", nuance: "발표·대본을 한 번 쭉 돌려보는 것.", ex: "Let us run through it one more time.", exKr: "한 번 더 쭉 가보자.", level: 2, tag: ["직장"] },

  // ═══ CALL ══════════════════════════════════════════════════════════
  { id: "call-off", verb: "call", phrase: "call off", kr: "취소하다", nuance: "이미 잡힌 일정·결혼식까지 취소.", ex: "They called off the wedding.", exKr: "걔네 결혼 취소했어.", level: 2, tag: ["일상"] },
  { id: "call-back", verb: "call", phrase: "call back", kr: "나중에 전화하다", nuance: "I will call you back은 통화 마무리 단골.", ex: "I will call you back in five.", exKr: "5분 뒤에 다시 전화할게.", level: 1, tag: ["일상"] },
  { id: "call-out", verb: "call", phrase: "call out", kr: "잘못을 지적하다 / 부르다", nuance: "He called me out은 걔가 내 잘못을 지적했어.", ex: "She called him out on his lie.", exKr: "걔 거짓말을 지적했어.", level: 2, tag: ["관계"] },
  { id: "call-up", verb: "call", phrase: "call up", kr: "전화하다", nuance: "그냥 call보다 친근한 회화 표현.", ex: "I will call you up tomorrow.", exKr: "내일 전화할게.", level: 1, tag: ["일상"] },
  { id: "call-in", verb: "call", phrase: "call in (sick)", kr: "(병가 등으로) 결근 전화", nuance: "call in sick은 아파서 못 가요 전화. 회사 영어.", ex: "I had to call in sick today.", exKr: "오늘 병가 냈어.", level: 2, tag: ["직장"] },
  { id: "call-on", verb: "call", phrase: "call on", kr: "(누구에게) 부탁하다 / 방문하다", nuance: "도움을 요청하거나 격식 있는 방문.", ex: "I may call on you for help.", exKr: "도움 좀 요청할 수도 있어.", level: 2, tag: ["관계"] },

  // ═══ FIGURE / WORK / HOLD ══════════════════════════════════════════
  { id: "figure-out", verb: "figure", phrase: "figure out", kr: "알아내다 / 이해하다", nuance: "머리를 굴려 답을 찾는 느낌. 과정이 강조.", ex: "I cannot figure out this puzzle.", exKr: "이 퍼즐 도저히 못 풀겠어.", level: 1, tag: ["일상"] },
  { id: "work-out", verb: "work", phrase: "work out", kr: "운동하다 / 잘 풀리다", nuance: "헬스장 + 일이 잘 풀린다는 두 의미.", ex: "Things will work out, do not worry.", exKr: "다 잘 풀릴 거야, 걱정 마.", level: 1, tag: ["감정"] },
  { id: "work-on", verb: "work", phrase: "work on", kr: "~을 작업하다 / 노력하다", nuance: "I am working on it은 하고 있어요 회사 단골.", ex: "I am working on my English.", exKr: "영어 공부하고 있어.", level: 1, tag: ["직장"] },
  { id: "work-up", verb: "work", phrase: "work up", kr: "(감정을) 끌어올리다", nuance: "용기·식욕 등을 끌어내는 그림.", ex: "I cannot work up the courage to ask.", exKr: "물어볼 용기가 안 나.", level: 2, tag: ["감정"] },
  { id: "hold-on", verb: "hold", phrase: "hold on", kr: "잠깐 기다려", nuance: "전화에서 Please hold on은 끊지 말고 기다려주세요.", ex: "Hold on, I think you are wrong.", exKr: "잠깐, 그건 좀 아닌 것 같아.", level: 1, tag: ["일상"] },
  { id: "hold-back", verb: "hold", phrase: "hold back", kr: "참다 / 망설이다", nuance: "눈물·말·감정을 억누름.", ex: "She held back her tears.", exKr: "걔 눈물을 참았어.", level: 2, tag: ["감정"] },
  { id: "hold-off", verb: "hold", phrase: "hold off", kr: "보류하다 / 미루다", nuance: "결정을 잠시 미루는 신중한 뉘앙스.", ex: "Let us hold off on the decision.", exKr: "결정은 좀 미루자.", level: 2, tag: ["직장"] },
  { id: "hold-out", verb: "hold", phrase: "hold out", kr: "버티다 / 견디다", nuance: "물자·체력이 떨어지는 와중에도 견딤.", ex: "How long can we hold out?", exKr: "얼마나 더 버틸 수 있어?", level: 2, tag: ["감정"] },
  { id: "hold-up", verb: "hold", phrase: "hold up", kr: "지연시키다 / 견디다", nuance: "교통체증·서류 처리가 지연되는 그림. 또는 잘 버티는지 안부.", ex: "Sorry, traffic held me up.", exKr: "미안, 차 막혀서 늦었어.", level: 2, tag: ["일상"] },

  // ═══ SET / SHOW / BRING ════════════════════════════════════════════
  { id: "set-up", verb: "set", phrase: "set up", kr: "설치하다 / 주선하다", nuance: "계정·장비 셋업 + 소개팅 주선까지 만능.", ex: "I will set up a meeting for tomorrow.", exKr: "내일 미팅 잡을게.", level: 1, tag: ["직장"] },
  { id: "set-off", verb: "set", phrase: "set off", kr: "출발하다 / 촉발하다", nuance: "여행 출발 + 알람·반응을 일으킴.", ex: "We set off at dawn.", exKr: "우린 새벽에 출발했어.", level: 2, tag: ["여행"] },
  { id: "set-aside", verb: "set", phrase: "set aside", kr: "따로 두다 / 배정하다", nuance: "시간·돈을 떼어놓는 그림.", ex: "I set aside an hour for exercise.", exKr: "운동에 한 시간 따로 빼.", level: 2, tag: ["일상"] },
  { id: "set-back", verb: "set", phrase: "set back", kr: "지연시키다 / (돈이) 들다", nuance: "프로젝트 지연 + That set me back $500 = 500달러 들었어.", ex: "That setback cost us a week.", exKr: "그 차질로 일주일 손해 봤어.", level: 2, tag: ["직장"] },
  { id: "show-up", verb: "show", phrase: "show up", kr: "나타나다", nuance: "약속 장소에 등장. turn up과 거의 동의.", ex: "He did not show up to the meeting.", exKr: "걔 회의에 안 나타났어.", level: 1, tag: ["직장"] },
  { id: "show-off", verb: "show", phrase: "show off", kr: "뽐내다 / 자랑하다", nuance: "He is a show-off는 쟤 잘난 척쟁이야.", ex: "Stop showing off your new car.", exKr: "새 차 좀 그만 자랑해.", level: 2, tag: ["관계"] },
  { id: "show-around", verb: "show", phrase: "show around", kr: "구경시켜주다", nuance: "처음 온 사람한테 동네·집을 안내.", ex: "Let me show you around.", exKr: "구경시켜 줄게.", level: 2, tag: ["여행"] },
  { id: "bring-up", verb: "bring", phrase: "bring up", kr: "(주제를) 꺼내다 / 키우다", nuance: "Why did you bring that up? = 왜 그 얘길 꺼내?", ex: "Why did you bring that up now?", exKr: "왜 지금 그 얘길 꺼내?", level: 2, tag: ["관계"] },
  { id: "bring-back", verb: "bring", phrase: "bring back", kr: "되돌리다 / 추억을 떠올리게 하다", nuance: "This song brings back memories는 회상 단골.", ex: "This song brings back memories.", exKr: "이 노래 추억 돋네.", level: 2, tag: ["감정"] },
  { id: "bring-on", verb: "bring", phrase: "bring on", kr: "(부정적 결과를) 초래하다", nuance: "스트레스·상황이 무언가를 유발할 때.", ex: "Stress can bring on headaches.", exKr: "스트레스가 두통을 유발해.", level: 2, tag: ["건강"] },
  { id: "bring-along", verb: "bring", phrase: "bring along", kr: "데려가다 / 가져가다", nuance: "동반자·물건을 같이 챙김.", ex: "Can I bring a friend along?", exKr: "친구 데려가도 돼?", level: 2, tag: ["관계"] },

  // ═══ KEEP / STAY / GIVE ════════════════════════════════════════════
  { id: "keep-up", verb: "keep", phrase: "keep up (with)", kr: "따라잡다 / 뒤처지지 않다", nuance: "트렌드·뉴스·일을 놓치지 않고 따라간다.", ex: "I cannot keep up with all this work.", exKr: "이 일 다 못 따라가겠어.", level: 2, tag: ["직장"] },
  { id: "keep-on", verb: "keep", phrase: "keep on", kr: "계속하다", nuance: "Keep on going! 응원 표현.", ex: "Just keep on trying.", exKr: "계속 시도해 봐.", level: 1, tag: ["감정"] },
  { id: "keep-out", verb: "keep", phrase: "keep out", kr: "들어오지 못하게 하다", nuance: "Keep out!은 출입금지 표지판에서 자주.", ex: "Keep the dog out of the kitchen.", exKr: "강아지 주방에 못 들어오게 해.", level: 2, tag: ["일상"] },
  { id: "keep-away", verb: "keep", phrase: "keep away", kr: "멀리하다 / 가까이 못 오게 하다", nuance: "위험한 것·사람을 피하라는 경고.", ex: "Keep away from him.", exKr: "걔 가까이 가지 마.", level: 2, tag: ["관계"] },
  { id: "keep-track-of", verb: "keep", phrase: "keep track of", kr: "기록·파악하다", nuance: "지출·일정을 놓치지 않고 따라가는 것.", ex: "I keep track of my expenses.", exKr: "내 지출 다 기록해.", level: 2, tag: ["일상"] },
  { id: "keep-in-touch", verb: "keep", phrase: "keep in touch", kr: "연락하고 지내다", nuance: "Stay in touch와 동의. 작별 인사 단골.", ex: "Let us keep in touch.", exKr: "연락하고 지내자.", level: 1, tag: ["관계"] },
  { id: "stay-up", verb: "stay", phrase: "stay up", kr: "안 자고 깨어 있다", nuance: "I stayed up till 3 = 3시까지 안 잤어.", ex: "I stayed up watching Netflix.", exKr: "넷플릭스 보느라 밤샜어.", level: 1, tag: ["일상"] },
  { id: "stay-in", verb: "stay", phrase: "stay in", kr: "집에 있다", nuance: "go out의 반대. 집콕.", ex: "Let us just stay in tonight.", exKr: "오늘 그냥 집에 있자.", level: 1, tag: ["일상"] },
  { id: "stay-out", verb: "stay", phrase: "stay out", kr: "외박하다 / 늦게까지 밖에 있다", nuance: "집에 안 들어가는 그림.", ex: "Do not stay out too late.", exKr: "너무 늦게까지 있지 마.", level: 2, tag: ["일상"] },
  { id: "stay-away", verb: "stay", phrase: "stay away", kr: "멀리하다", nuance: "사람·장소·습관을 피함.", ex: "Stay away from junk food.", exKr: "정크푸드 멀리해.", level: 2, tag: ["건강"] },
  { id: "give-up", verb: "give", phrase: "give up", kr: "포기하다", nuance: "quit과 동의. Do not give up!은 응원 1순위.", ex: "Do not give up on your dreams.", exKr: "꿈을 포기하지 마.", level: 1, tag: ["감정"] },
  { id: "give-in", verb: "give", phrase: "give in", kr: "굴복하다 / 마지못해 받아들이다", nuance: "상대 압력에 못 이겨 항복하는 뉘앙스.", ex: "Fine, I give in. You win.", exKr: "그래, 졌다. 네가 이겼어.", level: 2, tag: ["관계"] },
  { id: "give-back", verb: "give", phrase: "give back", kr: "돌려주다", nuance: "빌린 것 반환 + 사회 환원.", ex: "Can you give me back my book?", exKr: "내 책 좀 돌려줄래?", level: 1, tag: ["관계"] },
  { id: "give-out", verb: "give", phrase: "give out", kr: "나눠주다 / 다 닳다", nuance: "전단 배포 + 체력 떨어짐.", ex: "My legs gave out after the marathon.", exKr: "마라톤 끝나니 다리 풀렸어.", level: 2, tag: ["건강"] },
  { id: "give-away", verb: "give", phrase: "give away", kr: "거저 주다 / 비밀을 누설하다", nuance: "선물로 주거나 비밀이 들통나는 두 의미.", ex: "Do not give away the ending!", exKr: "결말 스포 하지 마!", level: 2, tag: ["관계"] },

  // ═══ MAKE ══════════════════════════════════════════════════════════
  { id: "make-up", verb: "make", phrase: "make up", kr: "지어내다 / 화해하다 / 화장하다", nuance: "거짓말 지어내기 + 싸운 뒤 화해 + 메이크업.", ex: "Are you making this up?", exKr: "지어낸 거 아니야?", level: 1, tag: ["관계"] },
  { id: "make-out", verb: "make", phrase: "make out", kr: "알아듣다 / 진하게 키스하다", nuance: "소리·글씨를 겨우 알아봄. 또는 미국 슬랭으로 키스.", ex: "I cannot make out what he is saying.", exKr: "걔 뭐라는지 못 알아듣겠어.", level: 2, tag: ["일상"] },
  { id: "make-it", verb: "make", phrase: "make it", kr: "해내다 / 시간 맞춰 가다", nuance: "성공 + 약속 시간 도착 둘 다.", ex: "Sorry, I cannot make it tonight.", exKr: "미안, 오늘 밤 못 갈 거 같아.", level: 1, tag: ["관계"] },
  { id: "make-up-for", verb: "make", phrase: "make up for", kr: "(잘못을) 만회하다 / 보상하다", nuance: "실수·결핍을 다른 걸로 메우는 그림.", ex: "Let me make it up to you.", exKr: "내가 보상할게.", level: 2, tag: ["관계"] },
  { id: "make-do", verb: "make", phrase: "make do (with)", kr: "그럭저럭 해 나가다", nuance: "있는 걸로 어떻게든 해결한다는 뉘앙스.", ex: "We will have to make do with what we have.", exKr: "있는 걸로 해결해야지.", level: 2, tag: ["일상"] },
  { id: "make-of", verb: "make", phrase: "make of", kr: "이해하다 / 어떻게 생각하다", nuance: "What do you make of this? = 이거 어떻게 봐?", ex: "What do you make of his behavior?", exKr: "걔 행동 어떻게 봐?", level: 2, tag: ["감정"] },

  // ═══ FALL ══════════════════════════════════════════════════════════
  { id: "fall-asleep", verb: "fall", phrase: "fall asleep", kr: "잠들다", nuance: "go to sleep과 다르게 의도치 않게 잠듦.", ex: "I fell asleep on the couch.", exKr: "소파에서 잠들었어.", level: 1, tag: ["일상"] },
  { id: "fall-apart", verb: "fall", phrase: "fall apart", kr: "무너지다 / 산산조각 나다", nuance: "물건이 부서지거나 인생·관계가 무너질 때.", ex: "Everything is falling apart.", exKr: "모든 게 다 무너지고 있어.", level: 2, tag: ["감정"] },
  { id: "fall-behind", verb: "fall", phrase: "fall behind", kr: "뒤처지다", nuance: "공부·일·일정에서 페이스를 못 따라감.", ex: "I am falling behind on my work.", exKr: "일이 자꾸 밀리고 있어.", level: 2, tag: ["직장"] },
  { id: "fall-for", verb: "fall", phrase: "fall for", kr: "반하다 / 속아 넘어가다", nuance: "사랑에 빠짐 + 거짓말에 속음 두 의미.", ex: "I fell for her right away.", exKr: "걔한테 바로 반했어.", level: 2, tag: ["관계"] },
  { id: "fall-out", verb: "fall", phrase: "fall out (with)", kr: "사이가 틀어지다", nuance: "친했던 사람과 다투고 멀어지는 그림.", ex: "We had a falling out last year.", exKr: "우리 작년에 사이 틀어졌어.", level: 2, tag: ["관계"] },
  { id: "fall-through", verb: "fall", phrase: "fall through", kr: "(계획이) 무산되다", nuance: "거의 다 됐던 일이 막판에 깨질 때.", ex: "The deal fell through.", exKr: "거래 무산됐어.", level: 2, tag: ["직장"] },
  { id: "fall-over", verb: "fall", phrase: "fall over", kr: "넘어지다", nuance: "사람·물건이 쓰러지는 그림.", ex: "He tripped and fell over.", exKr: "걔 발 걸려서 넘어졌어.", level: 1, tag: ["일상"] },

  // ═══ BLOW / KNOCK / KICK ═════════════════════════════════════════
  { id: "blow-up", verb: "blow", phrase: "blow up", kr: "폭발하다 / 화내다 / 인기 끌다", nuance: "물리적 폭발 + 감정 폭발 + SNS에서 떴다.", ex: "Her video blew up overnight.", exKr: "걔 영상 하루 만에 떴어.", level: 2, tag: ["감정"] },
  { id: "blow-off", verb: "blow", phrase: "blow off", kr: "(약속을) 무시하다 / 바람맞히다", nuance: "약속을 가볍게 어기는 무책임한 그림.", ex: "He blew me off yesterday.", exKr: "걔 어제 나 바람맞혔어.", level: 2, tag: ["관계"] },
  { id: "blow-away", verb: "blow", phrase: "blow away", kr: "감동시키다", nuance: "It blew me away는 진짜 충격적이었어 (좋은 의미).", ex: "Her performance blew me away.", exKr: "걔 공연에 감동받았어.", level: 2, tag: ["감정"] },
  { id: "knock-out", verb: "knock", phrase: "knock out", kr: "(권투에서) 쓰러뜨리다 / 깊이 잠들게 하다", nuance: "KO + 약·피로로 곯아떨어짐.", ex: "That medicine knocked me out.", exKr: "그 약 먹고 곯아떨어졌어.", level: 2, tag: ["건강"] },
  { id: "knock-off", verb: "knock", phrase: "knock off", kr: "(일을) 마치다 / 가짜의", nuance: "Let us knock off early = 일찍 퇴근하자. knockoff는 짝퉁.", ex: "Let us knock off at 5.", exKr: "5시에 퇴근하자.", level: 2, tag: ["직장"] },
  { id: "kick-off", verb: "kick", phrase: "kick off", kr: "시작하다", nuance: "회의·이벤트 개시. start의 회화 버전.", ex: "Let us kick off the meeting.", exKr: "미팅 시작합시다.", level: 2, tag: ["직장"] },
  { id: "kick-out", verb: "kick", phrase: "kick out", kr: "쫓아내다", nuance: "집·학교·팀에서 강제로 내보내는 그림.", ex: "He got kicked out of school.", exKr: "걔 학교에서 쫓겨났어.", level: 2, tag: ["관계"] },
  { id: "kick-back", verb: "kick", phrase: "kick back", kr: "느긋이 쉬다", nuance: "Just kicking back은 그냥 쉬고 있어.", ex: "I am just kicking back at home.", exKr: "그냥 집에서 쉬고 있어.", level: 2, tag: ["일상"] },

  // ═══ WALK / WATCH / SWITCH ════════════════════════════════════════
  { id: "walk-out", verb: "walk", phrase: "walk out", kr: "걸어 나가다 / 그만두다", nuance: "회의장 박차고 나가기 + 직장 그만두기.", ex: "He walked out in the middle of the meeting.", exKr: "걔 회의 중간에 나가버렸어.", level: 2, tag: ["직장"] },
  { id: "walk-away", verb: "walk", phrase: "walk away", kr: "그냥 떠나다 / 손 떼다", nuance: "관계·일에서 미련 없이 빠져나오는 그림.", ex: "Sometimes you just have to walk away.", exKr: "그냥 떠나야 할 때도 있어.", level: 2, tag: ["감정"] },
  { id: "walk-in-on", verb: "walk", phrase: "walk in on", kr: "(우연히) 목격하다", nuance: "방에 들어갔다가 못 볼 걸 본 어색한 상황.", ex: "I walked in on them kissing.", exKr: "걔네 키스하는 거 봐버렸어.", level: 2, tag: ["관계"] },
  { id: "watch-out", verb: "watch", phrase: "watch out", kr: "조심해", nuance: "Look out과 동의. 위험 경고.", ex: "Watch out for the car!", exKr: "차 조심해!", level: 1, tag: ["일상"] },
  { id: "switch-on", verb: "switch", phrase: "switch on/off", kr: "켜다/끄다", nuance: "turn on/off와 동의. 영국에서 더 흔함.", ex: "Switch off the lights when you leave.", exKr: "나갈 때 불 꺼.", level: 1, tag: ["일상"] },
  { id: "switch-up", verb: "switch", phrase: "switch up", kr: "바꾸다 / 변화 주다", nuance: "루틴·스타일에 변화를 주는 캐주얼.", ex: "I want to switch up my routine.", exKr: "루틴 좀 바꾸고 싶어.", level: 2, tag: ["일상"] },

  // ═══ TEAR / WEAR / SETTLE ═════════════════════════════════════════
  { id: "tear-up", verb: "tear", phrase: "tear up", kr: "찢다 / 눈물이 나다", nuance: "종이 찢기 + 감동·슬픔에 눈물 글썽.", ex: "I teared up watching it.", exKr: "그거 보면서 눈물 났어.", level: 2, tag: ["감정"] },
  { id: "wear-out", verb: "wear", phrase: "wear out", kr: "닳다 / 지치다", nuance: "옷·신발이 닳거나 사람이 진이 빠짐.", ex: "I am worn out from work.", exKr: "일 때문에 진 빠졌어.", level: 2, tag: ["감정", "건강"] },
  { id: "wear-off", verb: "wear", phrase: "wear off", kr: "(효과가) 사라지다", nuance: "약·마취·신선함이 점차 사라지는 그림.", ex: "The painkillers are wearing off.", exKr: "진통제 효과 떨어지고 있어.", level: 2, tag: ["건강"] },
  { id: "settle-down", verb: "settle", phrase: "settle down", kr: "정착하다 / 진정하다", nuance: "한곳에 자리 잡기 + 흥분 가라앉히기.", ex: "He finally settled down in Seoul.", exKr: "걔 드디어 서울에 정착했어.", level: 2, tag: ["일상"] },
  { id: "settle-for", verb: "settle", phrase: "settle for", kr: "(차선에) 만족하다", nuance: "원래 원하던 게 아닌 걸로 타협.", ex: "Do not settle for less.", exKr: "안주하지 마.", level: 2, tag: ["감정"] },
  { id: "settle-in", verb: "settle", phrase: "settle in", kr: "적응하다", nuance: "새 집·직장·환경에 익숙해지는 그림.", ex: "How are you settling in?", exKr: "적응 잘 하고 있어?", level: 2, tag: ["일상"] },

  // ═══ STAND / SIT ═══════════════════════════════════════════════════
  { id: "stand-out", verb: "stand", phrase: "stand out", kr: "두드러지다 / 눈에 띄다", nuance: "주변과 비교해 도드라진다는 그림.", ex: "Her resume really stands out.", exKr: "걔 이력서 진짜 눈에 띄어.", level: 2, tag: ["직장"] },
  { id: "stand-up", verb: "stand", phrase: "stand up", kr: "일어서다 / 바람맞히다", nuance: "물리적으로 서기 + 데이트 안 나타남.", ex: "He stood me up last night.", exKr: "걔 어젯밤에 나 바람맞혔어.", level: 2, tag: ["관계"] },
  { id: "stand-up-for", verb: "stand", phrase: "stand up for", kr: "편들다 / 옹호하다", nuance: "약자·신념을 위해 목소리 내는 그림.", ex: "Stand up for what you believe in.", exKr: "네가 믿는 걸 위해 목소리 내.", level: 2, tag: ["관계"] },
  { id: "stand-by", verb: "stand", phrase: "stand by", kr: "지지하다 / 대기하다", nuance: "어려울 때 옆을 지킴 + 대기.", ex: "I will stand by you no matter what.", exKr: "무슨 일이 있어도 네 편이야.", level: 2, tag: ["관계"] },
  { id: "sit-down", verb: "sit", phrase: "sit down", kr: "앉다", nuance: "기본 표현이지만 회의 sit-down은 진지한 만남.", ex: "Let us sit down and talk.", exKr: "앉아서 얘기 좀 하자.", level: 1, tag: ["일상"] },
  { id: "sit-back", verb: "sit", phrase: "sit back", kr: "느긋하게 앉다 / 손 놓다", nuance: "여유롭게 즐기기 + 행동하지 않고 방관.", ex: "Sit back and relax.", exKr: "편하게 앉아서 쉬어.", level: 2, tag: ["일상"] },

  // ═══ TALK / WRITE / READ ═══════════════════════════════════════════
  { id: "talk-into", verb: "talk", phrase: "talk into", kr: "설득해서 ~하게 하다", nuance: "원래 안 하려던 걸 하게 만드는 그림.", ex: "She talked me into going.", exKr: "걔가 가도록 설득했어.", level: 2, tag: ["관계"] },
  { id: "talk-out-of", verb: "talk", phrase: "talk out of", kr: "설득해서 ~을 못 하게 하다", nuance: "talk into의 반대.", ex: "I talked him out of quitting.", exKr: "걔 그만두는 거 말렸어.", level: 2, tag: ["관계"] },
  { id: "talk-back", verb: "talk", phrase: "talk back", kr: "말대꾸하다", nuance: "주로 부모·교사에 대한 어린이의 반항.", ex: "Do not talk back to your mother.", exKr: "엄마한테 말대꾸하지 마.", level: 2, tag: ["관계"] },
  { id: "talk-over", verb: "talk", phrase: "talk over", kr: "상의하다", nuance: "결정 전에 차분히 의논하는 그림.", ex: "Let us talk it over.", exKr: "한번 상의해 보자.", level: 2, tag: ["관계"] },
  { id: "write-down", verb: "write", phrase: "write down", kr: "적어두다", nuance: "잊지 않으려고 받아 적기.", ex: "Write it down so you do not forget.", exKr: "잊어버리지 않게 적어둬.", level: 1, tag: ["일상"] },
  { id: "write-up", verb: "write", phrase: "write up", kr: "정리해서 작성하다", nuance: "보고서·기사를 정식으로 작성.", ex: "Can you write up the report?", exKr: "보고서 작성해 줄래?", level: 2, tag: ["직장"] },
  { id: "write-off", verb: "write", phrase: "write off", kr: "포기하다 / 손실 처리", nuance: "사람·계획을 가망 없다고 치워버리는 그림.", ex: "Do not write him off yet.", exKr: "걔 아직 포기하지 마.", level: 2, tag: ["관계"] },
  { id: "read-up-on", verb: "read", phrase: "read up on", kr: "(주제를) 공부하다", nuance: "특정 주제를 자료 읽으며 깊이 파는 그림.", ex: "I need to read up on this.", exKr: "이거 좀 더 공부해야겠어.", level: 2, tag: ["직장"] },

  // ═══ SEND / SAVE / TRY ═════════════════════════════════════════════
  { id: "send-off", verb: "send", phrase: "send off", kr: "보내다 / 배웅하다", nuance: "편지·소포 발송 + 누구를 떠나보냄.", ex: "I sent off the package this morning.", exKr: "오늘 아침에 소포 보냈어.", level: 2, tag: ["일상"] },
  { id: "send-out", verb: "send", phrase: "send out", kr: "(여러 곳에) 발송하다", nuance: "이메일·초대장을 다수에게 일제히 보냄.", ex: "Did you send out the invitations?", exKr: "초대장 다 보냈어?", level: 2, tag: ["직장"] },
  { id: "send-back", verb: "send", phrase: "send back", kr: "되돌려 보내다", nuance: "음식·물건이 마음에 안 들 때 반품.", ex: "I sent the soup back.", exKr: "수프 반품했어.", level: 2, tag: ["일상"] },
  { id: "save-up", verb: "save", phrase: "save up (for)", kr: "(목적을 위해) 저축하다", nuance: "큰 구매를 위해 차곡차곡 모음.", ex: "I am saving up for a trip.", exKr: "여행 가려고 돈 모으고 있어.", level: 2, tag: ["일상"] },
  { id: "try-out", verb: "try", phrase: "try out", kr: "시험 삼아 해보다 / 오디션 보다", nuance: "새 기능·앱·역할을 한번 써봄.", ex: "Try out this app.", exKr: "이 앱 한번 써봐.", level: 2, tag: ["일상"] },
  { id: "try-on", verb: "try", phrase: "try on", kr: "입어보다", nuance: "옷가게에서 옷·신발 착용해 봄.", ex: "Can I try this on?", exKr: "이거 입어봐도 돼요?", level: 1, tag: ["일상"] },

  // ═══ DEAL / COUNT / GROW ═══════════════════════════════════════════
  { id: "deal-with", verb: "deal", phrase: "deal with", kr: "처리하다 / 다루다", nuance: "문제·사람을 감당해내는 그림. 회사 영어 단골.", ex: "I will deal with it tomorrow.", exKr: "내일 처리할게.", level: 1, tag: ["직장"] },
  { id: "count-on", verb: "count", phrase: "count on", kr: "믿다 / 기대다", nuance: "You can count on me = 나만 믿어. 신뢰 표현.", ex: "You can count on me.", exKr: "날 믿어도 돼.", level: 2, tag: ["관계"] },
  { id: "count-in", verb: "count", phrase: "count in", kr: "포함시키다", nuance: "Count me in! = 나도 낄게! 참여 의사.", ex: "Count me in for dinner.", exKr: "저녁 나도 낄게.", level: 2, tag: ["관계"] },
  { id: "count-out", verb: "count", phrase: "count out", kr: "제외하다", nuance: "Count me out = 나는 빠질게.", ex: "Count me out for that.", exKr: "그건 나 빼.", level: 2, tag: ["관계"] },
  { id: "grow-up", verb: "grow", phrase: "grow up", kr: "자라다 / 철 좀 들어", nuance: "Grow up!은 어른답게 굴어 짜증 표현.", ex: "I grew up in Busan.", exKr: "난 부산에서 자랐어.", level: 1, tag: ["일상"] },
  { id: "grow-on", verb: "grow", phrase: "grow on", kr: "점점 좋아지다", nuance: "처음엔 별로였는데 시간이 지나며 정드는 것.", ex: "This song is growing on me.", exKr: "이 노래 점점 좋아지네.", level: 2, tag: ["감정"] },
  { id: "grow-apart", verb: "grow", phrase: "grow apart", kr: "사이가 멀어지다", nuance: "친구·연인이 자연스럽게 멀어지는 그림.", ex: "We just grew apart.", exKr: "그냥 자연스럽게 멀어졌어.", level: 2, tag: ["관계"] },

  // ═══ MIX / SORT / LINE ═════════════════════════════════════════════
  { id: "mix-up", verb: "mix", phrase: "mix up", kr: "헷갈리다 / 섞다", nuance: "사람·이름을 헷갈림 + 재료 섞기.", ex: "I mixed up the dates.", exKr: "날짜 헷갈렸어.", level: 2, tag: ["일상"] },
  { id: "sort-out", verb: "sort", phrase: "sort out", kr: "해결하다 / 정리하다", nuance: "엉킨 문제·서류를 정돈해 푸는 그림.", ex: "I will sort it out.", exKr: "내가 해결할게.", level: 2, tag: ["직장"] },
  { id: "line-up", verb: "line", phrase: "line up", kr: "줄 서다 / 잡아두다", nuance: "사람들이 줄 + 회의·약속을 잡아둠.", ex: "I have a few interviews lined up.", exKr: "면접 몇 개 잡아놨어.", level: 2, tag: ["직장"] },

  // ═══ ASK / DRAG / PULL / PUSH / HAND ══════════════════════════════
  { id: "ask-out", verb: "ask", phrase: "ask out", kr: "데이트 신청하다", nuance: "He asked me out = 걔가 데이트 신청했어.", ex: "He finally asked me out.", exKr: "걔가 드디어 데이트 신청했어.", level: 2, tag: ["관계"] },
  { id: "ask-around", verb: "ask", phrase: "ask around", kr: "여기저기 물어보다", nuance: "여러 사람한테 정보를 수소문하는 그림.", ex: "Let me ask around.", exKr: "내가 좀 알아볼게.", level: 2, tag: ["일상"] },
  { id: "drag-on", verb: "drag", phrase: "drag on", kr: "(질질) 끌다 / 길어지다", nuance: "회의·영화가 지루하게 길어지는 그림.", ex: "The meeting dragged on for hours.", exKr: "회의가 몇 시간이나 질질 끌었어.", level: 2, tag: ["직장"] },
  { id: "pull-over", verb: "pull", phrase: "pull over", kr: "(차를) 갓길에 세우다", nuance: "운전 중 멈춤. 경찰이 세울 때도.", ex: "The cop pulled me over.", exKr: "경찰이 차 세웠어.", level: 2, tag: ["일상"] },
  { id: "pull-off", verb: "pull", phrase: "pull off", kr: "해내다 / 성공시키다", nuance: "어려운 일을 결국 성공시킬 때 감탄 표현.", ex: "I cannot believe she pulled it off.", exKr: "걔가 진짜 해냈다니 믿기지가 않아.", level: 2, tag: ["감정"] },
  { id: "pull-out", verb: "pull", phrase: "pull out", kr: "빠져나오다 / 철수하다", nuance: "주차 빠져나옴 + 사업·계약에서 손 뗌.", ex: "They pulled out of the deal.", exKr: "걔네 거래에서 손 뗐어.", level: 2, tag: ["직장"] },
  { id: "pull-up", verb: "pull", phrase: "pull up", kr: "(차를) 세우다 / 도착하다", nuance: "차가 어디 앞에 도착해 멈추는 그림.", ex: "He pulled up in front of my house.", exKr: "걔가 우리 집 앞에 차 세웠어.", level: 2, tag: ["일상"] },
  { id: "push-back", verb: "push", phrase: "push back", kr: "(일정을) 미루다 / 반발하다", nuance: "회의 일정 미루기 + 반대 의견.", ex: "Can we push back the meeting?", exKr: "회의 좀 미룰 수 있어?", level: 2, tag: ["직장"] },
  { id: "push-through", verb: "push", phrase: "push through", kr: "밀고 나가다", nuance: "어려움 속에서도 끝까지 해내는 그림.", ex: "Just push through it.", exKr: "그냥 밀고 나가.", level: 2, tag: ["감정"] },
  { id: "hand-in", verb: "hand", phrase: "hand in", kr: "제출하다", nuance: "과제·서류 제출. turn in과 동의.", ex: "I handed in my resignation.", exKr: "사직서 냈어.", level: 1, tag: ["직장"] },
  { id: "hand-out", verb: "hand", phrase: "hand out", kr: "나눠주다", nuance: "수업 자료·전단을 한 명씩 줌.", ex: "Hand out these papers, please.", exKr: "이 종이들 좀 나눠줘.", level: 2, tag: ["직장"] },
  { id: "hand-over", verb: "hand", phrase: "hand over", kr: "넘겨주다", nuance: "권한·물건을 정식으로 인계.", ex: "Please hand over the keys.", exKr: "열쇠 넘겨주세요.", level: 2, tag: ["직장"] },

  // ═══ LEARN / LAY / BUILD ═══════════════════════════════════════════
  { id: "learn-from", verb: "learn", phrase: "learn from", kr: "~로부터 배우다", nuance: "실수·경험에서 교훈을 얻는 그림.", ex: "Learn from your mistakes.", exKr: "실수에서 배워.", level: 2, tag: ["감정"] },
  { id: "lay-off", verb: "lay", phrase: "lay off", kr: "해고하다 / 그만 좀 해", nuance: "정리해고 + Lay off!는 그만 좀 해 짜증 표현.", ex: "She got laid off last month.", exKr: "걔 지난달에 정리해고 당했어.", level: 2, tag: ["직장"] },
  { id: "lay-out", verb: "lay", phrase: "lay out", kr: "펼쳐놓다 / 설명하다", nuance: "옷·자료를 펼치기 + 계획을 명확히 설명.", ex: "He laid out the plan clearly.", exKr: "걔가 계획을 명확히 설명했어.", level: 2, tag: ["직장"] },
  { id: "build-up", verb: "build", phrase: "build up", kr: "쌓아 올리다 / (서서히) 늘다", nuance: "근육·자신감·먼지 등이 쌓이는 그림.", ex: "Stress was building up.", exKr: "스트레스가 쌓이고 있었어.", level: 2, tag: ["감정"] },

  // ═══ BURN / COOL / DRY ═════════════════════════════════════════════
  { id: "burn-out", verb: "burn", phrase: "burn out", kr: "번아웃 되다 / 다 타다", nuance: "과로로 진이 빠짐. 현대 직장인 단골.", ex: "I am totally burned out.", exKr: "완전 번아웃이야.", level: 2, tag: ["직장", "건강"] },
  { id: "cool-down", verb: "cool", phrase: "cool down", kr: "식다 / 진정하다", nuance: "온도·열기 식기 + 흥분 가라앉히기.", ex: "Let it cool down a bit.", exKr: "좀 식혀.", level: 1, tag: ["감정"] },
  { id: "cool-off", verb: "cool", phrase: "cool off", kr: "열기를 식히다 / 진정하다", nuance: "감정 폭발 후 잠깐 떨어져 식히는 그림.", ex: "He needs to cool off.", exKr: "걔 좀 진정할 시간이 필요해.", level: 2, tag: ["감정"] },
  { id: "dry-up", verb: "dry", phrase: "dry up", kr: "마르다 / 고갈되다", nuance: "강·우물 + 자금·아이디어가 떨어짐.", ex: "Funding has dried up.", exKr: "자금이 고갈됐어.", level: 2, tag: ["직장"] },

  // ═══ 기타 핵심 ═════════════════════════════════════════════════════
  { id: "check-out", verb: "check", phrase: "check out", kr: "확인하다 / 체크아웃 하다", nuance: "Check this out!은 이거 봐봐! 회화 1순위.", ex: "Check out this video!", exKr: "이 영상 좀 봐봐!", level: 1, tag: ["일상"] },
  { id: "check-in", verb: "check", phrase: "check in (with)", kr: "안부 묻다 / 체크인 하다", nuance: "호텔 + He checked in with me는 안부 물어봄.", ex: "Just checking in to see how you are.", exKr: "잘 지내나 해서 연락했어.", level: 2, tag: ["관계", "직장"] },
  { id: "check-up-on", verb: "check", phrase: "check up on", kr: "(누구의 상태를) 확인하다", nuance: "아픈 사람·아이가 잘 있는지 살피는 그림.", ex: "I am checking up on my parents.", exKr: "부모님 잘 지내시는지 보러 가.", level: 2, tag: ["관계"] },
  { id: "drop-by", verb: "drop", phrase: "drop by", kr: "잠깐 들르다", nuance: "예고 없이 잠깐 들르는 캐주얼.", ex: "Feel free to drop by anytime.", exKr: "언제든 편하게 들러.", level: 2, tag: ["관계"] },
  { id: "drop-off", verb: "drop", phrase: "drop off", kr: "내려주다 / 갖다 주다", nuance: "I will drop you off는 차로 데려다줌.", ex: "I will drop you off at the station.", exKr: "역까지 데려다줄게.", level: 1, tag: ["일상"] },
  { id: "drop-out", verb: "drop", phrase: "drop out", kr: "중퇴하다 / 빠지다", nuance: "학교 자퇴 + 활동에서 빠짐.", ex: "He dropped out of college.", exKr: "걔 대학 중퇴했어.", level: 2, tag: ["직장"] },
  { id: "end-up", verb: "end", phrase: "end up", kr: "결국 ~하게 되다", nuance: "We ended up staying home은 결국 집에 있게 됐어.", ex: "We ended up staying home.", exKr: "결국 집에 있게 됐어.", level: 2, tag: ["일상"] },
  { id: "find-out", verb: "find", phrase: "find out", kr: "알게 되다", nuance: "정보를 듣고/보고 알게 된 뉘앙스.", ex: "I just found out she is pregnant.", exKr: "걔 임신했다는 거 방금 알았어.", level: 1, tag: ["일상"] },
  { id: "sign-up", verb: "sign", phrase: "sign up (for)", kr: "가입하다 / 신청하다", nuance: "서비스·강의 등록 단골.", ex: "I signed up for a yoga class.", exKr: "요가 수업 신청했어.", level: 1, tag: ["일상"] },
  { id: "sign-in", verb: "sign", phrase: "sign in / sign out", kr: "로그인 / 로그아웃", nuance: "log in과 거의 동의. 디지털 일상.", ex: "Sign in to your account.", exKr: "계정 로그인 하세요.", level: 1, tag: ["일상"] },
  { id: "log-in", verb: "log", phrase: "log in / log out", kr: "로그인 / 로그아웃", nuance: "sign in/out과 거의 동의.", ex: "I cannot log in to my account.", exKr: "계정 로그인이 안 돼.", level: 1, tag: ["일상"] },
  { id: "cut-off", verb: "cut", phrase: "cut off", kr: "끊다 / 가로막다", nuance: "말 자르기 + 인연 끊기 + 차에서 끼어들기.", ex: "Do not cut me off when I am talking.", exKr: "내 말 끊지 마.", level: 2, tag: ["관계"] },
  { id: "cut-down-on", verb: "cut", phrase: "cut down on", kr: "줄이다", nuance: "흡연·음주·당분 섭취량을 줄이는 그림.", ex: "I am cutting down on sugar.", exKr: "설탕 줄이는 중이야.", level: 2, tag: ["건강"] },
  { id: "cut-out", verb: "cut", phrase: "cut out", kr: "끊다 / 잘라내다", nuance: "Cut it out!은 그만해! 짜증 표현.", ex: "Cut it out!", exKr: "그만 좀 해!", level: 2, tag: ["감정"] },
  { id: "point-out", verb: "point", phrase: "point out", kr: "지적하다 / 짚어주다", nuance: "오류·사실을 짚어줄 때. criticize보다 중립.", ex: "She pointed out a typo.", exKr: "오타 짚어줬어.", level: 2, tag: ["직장"] },
  { id: "fill-out", verb: "fill", phrase: "fill out", kr: "(서류를) 작성하다", nuance: "신청서·양식 칸 채우기.", ex: "Please fill out this form.", exKr: "이 양식 작성해 주세요.", level: 1, tag: ["일상"] },
  { id: "fill-in", verb: "fill", phrase: "fill in", kr: "(빈칸을) 채우다 / 대신하다", nuance: "빈칸 + 자리 비운 동료 대신 일함.", ex: "Can you fill in for me?", exKr: "내 대신 좀 일해 줄래?", level: 2, tag: ["직장"] },
  { id: "fill-up", verb: "fill", phrase: "fill up", kr: "가득 채우다 / 배부르다", nuance: "주유소에서 기름 가득 + 배 부름.", ex: "Fill it up, please.", exKr: "가득 채워주세요.", level: 1, tag: ["일상"] },
  { id: "back-up", verb: "back", phrase: "back up", kr: "뒷받침 / 백업 / 후진", nuance: "주장 뒷받침 + 데이터 백업 + 차 후진.", ex: "I have got your back. I will back you up.", exKr: "내가 있잖아, 편들어 줄게.", level: 2, tag: ["직장"] },
  { id: "back-out", verb: "back", phrase: "back out", kr: "발 빼다 / 약속 어기다", nuance: "거의 다 정해놓고 막판에 빠지는 그림.", ex: "Do not back out now.", exKr: "이제 와서 빠지지 마.", level: 2, tag: ["관계"] },
  { id: "back-off", verb: "back", phrase: "back off", kr: "물러서다 / 좀 비켜", nuance: "Back off!은 좀 떨어져 짜증 표현.", ex: "Back off, give me some space.", exKr: "좀 떨어져, 공간 좀 줘.", level: 2, tag: ["관계"] },
  { id: "mess-up", verb: "mess", phrase: "mess up", kr: "망치다 / 실수하다", nuance: "I messed up은 사과 단골.", ex: "I really messed up this time.", exKr: "이번엔 진짜 망쳤어.", level: 2, tag: ["감정"] },
  { id: "mess-around", verb: "mess", phrase: "mess around", kr: "장난치다 / 빈둥거리다", nuance: "진지하게 안 하고 가지고 노는 그림.", ex: "Stop messing around.", exKr: "장난 좀 그만 쳐.", level: 2, tag: ["일상"] },
  { id: "mess-with", verb: "mess", phrase: "mess with", kr: "건드리다 / 함부로 대하다", nuance: "Do not mess with me는 나 건드리지 마.", ex: "Do not mess with him.", exKr: "걔 건드리지 마.", level: 2, tag: ["관계"] },
  { id: "cheer-up", verb: "cheer", phrase: "cheer up", kr: "기운 내", nuance: "우울한 사람한테 Cheer up!은 힘내!", ex: "Cheer up, things will get better.", exKr: "기운 내, 다 좋아질 거야.", level: 1, tag: ["감정"] },
  { id: "calm-down", verb: "calm", phrase: "calm down", kr: "진정해", nuance: "흥분한 사람 진정시키기.", ex: "Calm down, let us talk it through.", exKr: "진정하고, 차분히 얘기하자.", level: 1, tag: ["감정"] },
  { id: "shut-up", verb: "shut", phrase: "shut up", kr: "입 닥쳐 / 말도 안 돼!", nuance: "직역은 무례하지만 친구 사이엔 감탄으로도.", ex: "Shut up, no way!", exKr: "헐 진짜? 말도 안 돼!", level: 1, tag: ["감정"] },
  { id: "shut-down", verb: "shut", phrase: "shut down", kr: "(가게·기계를) 닫다 / 거절하다", nuance: "사업체 폐쇄 + 의견을 단호히 거절.", ex: "She shut down my idea immediately.", exKr: "걔가 내 아이디어 바로 거절했어.", level: 2, tag: ["직장"] },
  { id: "dress-up", verb: "dress", phrase: "dress up", kr: "차려입다", nuance: "평소보다 격식 있게.", ex: "Should I dress up for the party?", exKr: "파티에 차려입고 가야 해?", level: 1, tag: ["일상"] },
  { id: "dress-down", verb: "dress", phrase: "dress down", kr: "편하게 입다", nuance: "직장에서 캐주얼하게 입는 날 dress-down day.", ex: "Friday is dress-down day.", exKr: "금요일은 캐주얼 데이야.", level: 2, tag: ["직장"] },
  { id: "eat-out", verb: "eat", phrase: "eat out", kr: "외식하다", nuance: "집밥의 반대.", ex: "Let us eat out tonight.", exKr: "오늘 저녁 외식하자.", level: 1, tag: ["일상"] },
  { id: "eat-up", verb: "eat", phrase: "eat up", kr: "다 먹다 / (시간을) 잡아먹다", nuance: "밥 다 먹기 + 시간을 잡아먹는 활동.", ex: "Commuting eats up my time.", exKr: "출퇴근이 시간 다 잡아먹어.", level: 2, tag: ["일상"] },
  { id: "sleep-in", verb: "sleep", phrase: "sleep in", kr: "(의도적) 늦잠 자다", nuance: "주말에 일부러 푹 자는 것.", ex: "I love to sleep in on Saturdays.", exKr: "토요일엔 늦잠 자는 게 좋아.", level: 1, tag: ["일상"] },
  { id: "sleep-on-it", verb: "sleep", phrase: "sleep on it", kr: "하룻밤 자고 결정하다", nuance: "중요한 결정을 자고 일어나서 다시 보자는 표현.", ex: "Let me sleep on it.", exKr: "하룻밤 자고 생각해 볼게.", level: 2, tag: ["감정"] },
  { id: "pass-out", verb: "pass", phrase: "pass out", kr: "기절하다", nuance: "술·더위·충격 등으로 의식 잃음.", ex: "He passed out from the heat.", exKr: "더위 먹어서 기절했어.", level: 2, tag: ["건강"] },
  { id: "pass-away", verb: "pass", phrase: "pass away", kr: "돌아가시다 (사망)", nuance: "die의 정중한 표현. 부고 자리에 단골.", ex: "Her grandmother passed away last year.", exKr: "걔 할머니 작년에 돌아가셨어.", level: 2, tag: ["관계"] },
  { id: "pass-on", verb: "pass", phrase: "pass on", kr: "전달하다 / 사양하다", nuance: "메시지 전달 + 정중히 사양.", ex: "I will pass on dessert tonight.", exKr: "오늘 디저트는 사양할게.", level: 2, tag: ["일상"] },
  { id: "throw-up", verb: "throw", phrase: "throw up", kr: "토하다", nuance: "vomit의 일상 회화 표현.", ex: "I think I am gonna throw up.", exKr: "토할 거 같아.", level: 1, tag: ["건강"] },
  { id: "throw-away", verb: "throw", phrase: "throw away", kr: "버리다", nuance: "쓰레기를 버리는 가장 기본 표현.", ex: "Just throw it away.", exKr: "그냥 버려.", level: 1, tag: ["일상"] },
  { id: "throw-in", verb: "throw", phrase: "throw in", kr: "덤으로 주다", nuance: "거래에서 덤·서비스로 끼워주는 그림.", ex: "I will throw in free shipping.", exKr: "무료배송 덤으로 드릴게요.", level: 2, tag: ["일상"] },
  { id: "wake-up", verb: "wake", phrase: "wake up", kr: "잠에서 깨다", nuance: "get up과 다르게 의식이 깨어남.", ex: "Wake up! It is already 10.", exKr: "일어나! 벌써 10시야.", level: 1, tag: ["일상"] },
  { id: "move-on", verb: "move", phrase: "move on", kr: "잊고 넘어가다", nuance: "실연·과거를 떨치고 앞으로 나아감.", ex: "It is time to move on.", exKr: "이제 넘어갈 때야.", level: 2, tag: ["감정"] },
  { id: "move-in", verb: "move", phrase: "move in / out", kr: "이사 들어가다 / 나가다", nuance: "새 집·아파트 입주·퇴거.", ex: "I just moved in last week.", exKr: "지난주에 이사 왔어.", level: 1, tag: ["일상"] },
  { id: "move-up", verb: "move", phrase: "move up", kr: "승진하다 / 앞당기다", nuance: "직급 상승 + 일정을 앞으로.", ex: "She is moving up in the company.", exKr: "걔 회사에서 승진 중이야.", level: 2, tag: ["직장"] },
  { id: "speak-up", verb: "speak", phrase: "speak up", kr: "크게 말하다 / 의견 내다", nuance: "안 들릴 때 + 회의에서 할 말 하라.", ex: "Speak up, I cannot hear you.", exKr: "더 크게 말해, 안 들려.", level: 2, tag: ["직장"] },
  { id: "speak-out", verb: "speak", phrase: "speak out", kr: "공개적으로 발언하다", nuance: "불의·문제에 대해 공식적으로 목소리 냄.", ex: "She spoke out against discrimination.", exKr: "걔 차별에 반대 목소리 냈어.", level: 2, tag: ["관계"] },
  { id: "reach-out", verb: "reach", phrase: "reach out (to)", kr: "연락하다 / 손 내밀다", nuance: "비즈니스 영어 1순위.", ex: "Feel free to reach out anytime.", exKr: "언제든 연락해.", level: 2, tag: ["직장", "이메일"] },
  { id: "follow-up", verb: "follow", phrase: "follow up", kr: "후속 조치하다", nuance: "이메일·미팅 뒤에 후속 연락.", ex: "I will follow up next week.", exKr: "다음 주에 다시 연락할게.", level: 2, tag: ["직장", "이메일"] },
  { id: "follow-through", verb: "follow", phrase: "follow through", kr: "끝까지 해내다", nuance: "약속·계획을 말로만 끝내지 않고 실행.", ex: "He never follows through.", exKr: "걔는 절대 끝까지 안 해.", level: 2, tag: ["직장"] },
  { id: "step-up", verb: "step", phrase: "step up", kr: "(역할을) 더 적극적으로 맡다", nuance: "위기에 책임지고 나서는 그림.", ex: "It is time to step up.", exKr: "이제 적극적으로 나설 때야.", level: 2, tag: ["직장"] },
  { id: "step-down", verb: "step", phrase: "step down", kr: "사임하다 / 물러나다", nuance: "고위직에서 자리에서 물러남.", ex: "The CEO stepped down.", exKr: "CEO가 사임했어.", level: 2, tag: ["직장"] },
  { id: "step-in", verb: "step", phrase: "step in", kr: "개입하다", nuance: "갈등·문제에 들어가 중재하는 그림.", ex: "I had to step in.", exKr: "내가 끼어들 수밖에 없었어.", level: 2, tag: ["관계"] },
  { id: "step-aside", verb: "step", phrase: "step aside", kr: "비켜서다 / 자리를 양보하다", nuance: "물리적 비켜섬 + 직책 양보.", ex: "She stepped aside for the new leader.", exKr: "걔가 새 리더에게 자리 양보했어.", level: 2, tag: ["직장"] },
  { id: "act-up", verb: "act", phrase: "act up", kr: "말썽 부리다 / 기기가 오작동", nuance: "아이가 떼쓰기 + 컴퓨터·차가 이상 작동.", ex: "My laptop is acting up.", exKr: "노트북이 자꾸 이상해.", level: 2, tag: ["일상"] },
  { id: "act-out", verb: "act", phrase: "act out", kr: "(감정을) 행동으로 드러내다", nuance: "특히 아이가 부정적 감정을 행동으로 표출.", ex: "Kids act out when they are tired.", exKr: "애들은 피곤하면 떼써.", level: 2, tag: ["감정"] },
  { id: "back-down", verb: "back", phrase: "back down", kr: "물러서다 / 굴복하다", nuance: "주장하던 입장에서 한 발 뒤로 빠짐.", ex: "He refused to back down.", exKr: "걔는 절대 안 물러섰어.", level: 2, tag: ["관계"] },
  { id: "split-up", verb: "split", phrase: "split up", kr: "헤어지다 / 갈라서다", nuance: "break up과 비슷. 그룹·관계 해체.", ex: "The band split up.", exKr: "그 밴드 해체됐어.", level: 2, tag: ["관계"] },
  { id: "make-it-up", verb: "make", phrase: "make it up to (someone)", kr: "보상하다 / 만회하다", nuance: "잘못한 일을 다른 걸로 갚는 그림.", ex: "Let me make it up to you.", exKr: "내가 만회할게.", level: 2, tag: ["관계"] },
  { id: "stick-around", verb: "stick", phrase: "stick around", kr: "근처에 머물다", nuance: "떠나지 않고 좀 더 있는 그림. stay around.", ex: "Stick around, the show is starting.", exKr: "좀 있어 봐, 쇼 시작해.", level: 2, tag: ["관계"] },
  { id: "stick-with", verb: "stick", phrase: "stick with", kr: "고수하다 / 계속하다", nuance: "원래 하던 것·계획을 유지하는 그림.", ex: "Stick with your original plan.", exKr: "원래 계획 그대로 가.", level: 2, tag: ["감정"] },
  { id: "stick-to", verb: "stick", phrase: "stick to", kr: "지키다 / 충실하다", nuance: "계획·약속·다이어트를 끝까지 지킴.", ex: "Stick to the plan.", exKr: "계획대로 해.", level: 2, tag: ["일상"] },
  { id: "stick-up-for", verb: "stick", phrase: "stick up for", kr: "편들다 / 옹호하다", nuance: "stand up for와 동의. 약자 편들기.", ex: "She always sticks up for me.", exKr: "걔는 항상 내 편이야.", level: 2, tag: ["관계"] },
  { id: "drop-in", verb: "drop", phrase: "drop in", kr: "잠깐 들르다", nuance: "drop by와 동의. 예고 없이 잠깐.", ex: "Drop in whenever you want.", exKr: "원할 때 언제든 들러.", level: 2, tag: ["관계"] },
  { id: "let-down", verb: "let", phrase: "let down", kr: "실망시키다", nuance: "기대를 저버리는 무거운 표현.", ex: "I do not want to let you down.", exKr: "널 실망시키고 싶지 않아.", level: 2, tag: ["관계"] },
  { id: "let-go", verb: "let", phrase: "let go (of)", kr: "놓아주다 / 잊다", nuance: "물건 놓기 + 감정·과거를 흘려보냄.", ex: "You need to let it go.", exKr: "이제 좀 놔줘야 해.", level: 2, tag: ["감정"] },
  { id: "let-in", verb: "let", phrase: "let in", kr: "들여보내다", nuance: "사람·정보·감정을 안으로 들이는 그림.", ex: "Let me in!", exKr: "들여보내 줘!", level: 1, tag: ["일상"] },
  { id: "let-out", verb: "let", phrase: "let out", kr: "내보내다 / (소리를) 내다", nuance: "사람 내보내기 + 비명·한숨 내기.", ex: "She let out a sigh.", exKr: "걔가 한숨 내쉬었어.", level: 2, tag: ["감정"] },
  { id: "leave-out", verb: "leave", phrase: "leave out", kr: "빼다 / 제외하다", nuance: "리스트·이야기에서 빼먹는 그림.", ex: "You left out an important detail.", exKr: "중요한 거 빼먹었어.", level: 2, tag: ["직장"] },
  { id: "leave-behind", verb: "leave", phrase: "leave behind", kr: "두고 가다", nuance: "물건·사람을 의도적·비의도적으로 남김.", ex: "Do not leave me behind.", exKr: "나 두고 가지 마.", level: 2, tag: ["관계"] },
  { id: "watch-over", verb: "watch", phrase: "watch over", kr: "지켜보다 / 보살피다", nuance: "아이·소중한 사람·소지품을 지킴.", ex: "Can you watch over my bag?", exKr: "내 가방 좀 봐줄래?", level: 2, tag: ["관계"] },
  { id: "wind-up", verb: "wind", phrase: "wind up", kr: "결국 ~하게 되다", nuance: "end up과 거의 동의. 의도와 다른 결과.", ex: "We wound up at a karaoke bar.", exKr: "결국 노래방 가게 됐어.", level: 2, tag: ["일상"] },
  { id: "wind-down", verb: "wind", phrase: "wind down", kr: "긴장을 풀다", nuance: "잠들기 전·주말에 천천히 휴식 모드로.", ex: "I need to wind down before bed.", exKr: "자기 전에 좀 풀어야 해.", level: 2, tag: ["일상"] },
  { id: "warm-up", verb: "warm", phrase: "warm up", kr: "준비운동 / 데우다", nuance: "운동 전 워밍업 + 음식·관계 데우기.", ex: "Let me warm up the food.", exKr: "음식 좀 데울게.", level: 1, tag: ["일상"] },
  { id: "warm-up-to", verb: "warm", phrase: "warm up to", kr: "(점차) 호감을 갖다", nuance: "처음엔 거리감 있다가 정드는 그림.", ex: "She is warming up to the idea.", exKr: "걔 그 아이디어에 마음이 가는 듯.", level: 2, tag: ["감정"] },
  { id: "ease-up", verb: "ease", phrase: "ease up", kr: "느슨하게 하다 / 봐주다", nuance: "압박·속도를 줄이는 그림.", ex: "Ease up on him a bit.", exKr: "걔 좀 봐줘.", level: 2, tag: ["관계"] },
  { id: "live-up-to", verb: "live", phrase: "live up to", kr: "(기대에) 부응하다", nuance: "명성·기대치를 충족시키는 그림.", ex: "It lived up to the hype.", exKr: "명성 그대로였어.", level: 2, tag: ["감정"] },
  { id: "carry-out", verb: "carry", phrase: "carry out", kr: "수행하다 / 실행하다", nuance: "계획·명령을 실행에 옮기는 격식 표현.", ex: "Carry out the plan.", exKr: "계획대로 실행해.", level: 2, tag: ["직장"] },
  { id: "carry-on", verb: "carry", phrase: "carry on", kr: "계속하다", nuance: "Keep carrying on. 영국 영어에서 더 흔함.", ex: "Carry on with your work.", exKr: "하던 일 계속해.", level: 2, tag: ["직장"] },
  { id: "carry-away", verb: "carry", phrase: "get carried away", kr: "흥분해서 도가 지나치다", nuance: "신나서 정도를 넘어버리는 그림.", ex: "Sorry, I got carried away.", exKr: "미안, 너무 들떴어.", level: 2, tag: ["감정"] },
  { id: "stand-for", verb: "stand", phrase: "stand for", kr: "의미하다 / 용납하다", nuance: "약자가 의미하는 것 + 부정문에서 용납.", ex: "What does NASA stand for?", exKr: "NASA는 뭐의 약자야?", level: 2, tag: ["일상"] },
  { id: "make-fun-of", verb: "make", phrase: "make fun of", kr: "놀리다 / 비웃다", nuance: "tease와 비슷. 누군가를 웃음거리로.", ex: "Stop making fun of me.", exKr: "그만 놀려.", level: 2, tag: ["관계"] },
  { id: "have-on", verb: "have", phrase: "have on", kr: "(옷을) 입고 있다", nuance: "wear와 동의. 입고 있는 상태.", ex: "What did she have on?", exKr: "걔 뭐 입고 있었어?", level: 2, tag: ["일상"] },
  { id: "rule-out", verb: "rule", phrase: "rule out", kr: "배제하다", nuance: "가능성·옵션을 후보에서 제외.", ex: "We can rule out that option.", exKr: "그 옵션은 빼도 돼.", level: 2, tag: ["직장"] },
  { id: "screw-up", verb: "screw", phrase: "screw up", kr: "망치다 (비속어)", nuance: "mess up의 더 거친 버전.", ex: "I screwed up big time.", exKr: "완전 크게 망쳤어.", level: 2, tag: ["감정"] },
  { id: "open-up", verb: "open", phrase: "open up", kr: "마음을 열다 / 새로 열다", nuance: "속마음 털어놓기 + 가게 오픈.", ex: "She finally opened up to me.", exKr: "걔가 드디어 마음을 열었어.", level: 2, tag: ["감정"] },
  { id: "show-up-to", verb: "show", phrase: "show up to", kr: "(어디에) 나타나다", nuance: "show up과 동의. 약속 장소 등장.", ex: "He did not show up to class.", exKr: "걔 수업에 안 왔어.", level: 1, tag: ["직장"] },
  { id: "kick-in", verb: "kick", phrase: "kick in", kr: "(효과가) 나타나다 / (제도가) 시작되다", nuance: "약효가 들기 시작 + 정책 발효.", ex: "The medicine is kicking in.", exKr: "약효가 돌기 시작해.", level: 2, tag: ["건강"] },
  { id: "ramp-up", verb: "ramp", phrase: "ramp up", kr: "(생산·노력을) 늘리다", nuance: "사업·생산량을 단계적으로 키움.", ex: "We are ramping up production.", exKr: "생산량 늘리는 중이야.", level: 2, tag: ["직장"] },
  { id: "narrow-down", verb: "narrow", phrase: "narrow down", kr: "범위를 좁히다", nuance: "선택지·후보를 줄여나가는 그림.", ex: "We narrowed it down to three.", exKr: "세 개로 좁혔어.", level: 2, tag: ["직장"] },
  { id: "wrap-up", verb: "wrap", phrase: "wrap up", kr: "마무리하다 / 끝내다", nuance: "회의·일·프로젝트 마무리 단골.", ex: "Let us wrap up the meeting.", exKr: "회의 마무리합시다.", level: 2, tag: ["직장"] },
  { id: "spell-out", verb: "spell", phrase: "spell out", kr: "또박또박 설명하다", nuance: "헷갈리는 사람한테 하나하나 풀어 설명.", ex: "Do I have to spell it out for you?", exKr: "꼭 하나하나 다 설명해야겠어?", level: 2, tag: ["관계"] },
  { id: "look-out-for", verb: "look", phrase: "look out for", kr: "조심하다 / 챙겨주다", nuance: "위험 경계 + 누구를 챙겨주는 두 의미.", ex: "Look out for each other.", exKr: "서로 잘 챙겨.", level: 2, tag: ["관계"] },
  { id: "doze-off", verb: "doze", phrase: "doze off", kr: "깜빡 졸다", nuance: "fall asleep과 비슷하지만 짧은 졸음.", ex: "I dozed off during the movie.", exKr: "영화 보다가 깜빡 졸았어.", level: 2, tag: ["일상"] },
  { id: "freak-out", verb: "freak", phrase: "freak out", kr: "흥분하다 / 멘붕 오다", nuance: "충격·공포·분노로 정신줄 놓는 그림.", ex: "Do not freak out.", exKr: "진정해, 멘붕 오지 마.", level: 2, tag: ["감정"] },
  { id: "geek-out", verb: "geek", phrase: "geek out", kr: "덕질하다", nuance: "좋아하는 분야에 광적으로 빠져 신남.", ex: "I am geeking out over this game.", exKr: "이 게임 완전 덕질 중.", level: 2, tag: ["취미"] },
  { id: "chill-out", verb: "chill", phrase: "chill out", kr: "진정해 / 쉬다", nuance: "calm down의 캐주얼 버전.", ex: "Chill out, it is fine.", exKr: "진정해, 괜찮아.", level: 1, tag: ["감정"] },
  { id: "hook-up", verb: "hook", phrase: "hook up", kr: "연결하다 / 만나다", nuance: "기기 연결 + 캐주얼한 만남(미국 슬랭).", ex: "Let us hook up later.", exKr: "이따 보자.", level: 2, tag: ["관계"] },
  { id: "look-up-from", verb: "look", phrase: "live with", kr: "받아들이고 살다", nuance: "어쩔 수 없는 상황을 감수.", ex: "I can live with that.", exKr: "그 정도는 괜찮아.", level: 2, tag: ["감정"] },
  { id: "rip-off", verb: "rip", phrase: "rip off", kr: "바가지 씌우다 / 베끼다", nuance: "비싸게 팔아 등쳐먹기 + 표절.", ex: "That place ripped me off.", exKr: "거기서 바가지 썼어.", level: 2, tag: ["일상"] },
  { id: "jot-down", verb: "jot", phrase: "jot down", kr: "재빨리 적다", nuance: "write down보다 빠르고 짧게 메모.", ex: "Let me jot that down.", exKr: "잠깐 적어둘게.", level: 2, tag: ["직장"] },
];

const VERBS = Array.from(new Set(PHRASAL_VERBS.map((p) => p.verb)));
const TAGS = Array.from(new Set(PHRASAL_VERBS.flatMap((p) => p.tag)));

export default function PhrasalVerbsApp() {
  const [profile, setProfile] = useState(null);
  const [profiles, setProfiles] = useState([]);

  // 프로필 목록 로드
  useEffect(() => {
    try {
      const list = localStorage.getItem("phrasal-profiles");
      if (list) setProfiles(JSON.parse(list));
      const last = localStorage.getItem("phrasal-last-profile");
      if (last) setProfile(last);
    } catch (e) {}
  }, []);

  const saveProfiles = (list) => {
    setProfiles(list);
    try { localStorage.setItem("phrasal-profiles", JSON.stringify(list)); } catch (e) {}
  };

  const selectProfile = (name) => {
    setProfile(name);
    try { localStorage.setItem("phrasal-last-profile", name); } catch (e) {}
  };

  if (!profile) {
    return <ProfileSelector profiles={profiles} onSelect={selectProfile} onSaveProfiles={saveProfiles} />;
  }

  return <MainApp profile={profile} onChangeProfile={() => setProfile(null)} />;
}

function ProfileSelector({ profiles, onSelect, onSaveProfiles }) {
  const [newName, setNewName] = useState("");

  const addProfile = () => {
    const name = newName.trim();
    if (!name) return;
    if (profiles.includes(name)) {
      onSelect(name);
      return;
    }
    const updated = [...profiles, name];
    onSaveProfiles(updated);
    onSelect(name);
    setNewName("");
  };

  const removeProfile = (name) => {
    if (!confirm(`'${name}' 프로필을 삭제할까요? 진도가 모두 사라집니다.`)) return;
    const updated = profiles.filter((p) => p !== name);
    onSaveProfiles(updated);
    try {
      localStorage.removeItem(`phrasal-progress-${name}`);
      localStorage.removeItem(`phrasal-bookmarks-${name}`);
    } catch (e) {}
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #faf7f2 0%, #f0ebe0 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: "440px", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1
            className="display-font"
            style={{ fontSize: "48px", fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1, marginBottom: "12px" }}
          >
            누구세요?
          </h1>
          <p style={{ color: "#78716c", fontSize: "15px" }}>
            프로필별로 진도가 따로 관리돼요.
          </p>
        </div>

        {profiles.length > 0 && (
          <div style={{ marginBottom: "24px" }}>
            <div style={{ fontSize: "11px", color: "#a8a29e", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
              기존 프로필
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {profiles.map((name) => (
                <div key={name} style={{ display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => onSelect(name)}
                    style={{
                      flex: 1,
                      background: "#fff",
                      border: "1px solid rgba(0,0,0,0.08)",
                      borderRadius: "12px",
                      padding: "16px 20px",
                      textAlign: "left",
                      cursor: "pointer",
                      fontSize: "16px",
                      fontWeight: 500,
                      color: "#2a2419",
                    }}
                  >
                    👤 {name}
                  </button>
                  <button
                    onClick={() => removeProfile(name)}
                    style={{
                      background: "#fff",
                      border: "1px solid rgba(0,0,0,0.08)",
                      borderRadius: "12px",
                      padding: "0 16px",
                      cursor: "pointer",
                      color: "#a8a29e",
                      fontSize: "18px",
                    }}
                    title="프로필 삭제"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <div style={{ fontSize: "11px", color: "#a8a29e", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
            새 프로필
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addProfile()}
              placeholder="이름 입력 (예: 현욱, 누나)"
              style={{
                flex: 1,
                background: "#fff",
                border: "1px solid rgba(0,0,0,0.08)",
                borderRadius: "12px",
                padding: "16px 20px",
                fontSize: "15px",
                outline: "none",
              }}
            />
            <button
              onClick={addProfile}
              style={{
                background: "#2a2419",
                color: "#faf7f2",
                border: "none",
                borderRadius: "12px",
                padding: "0 24px",
                cursor: "pointer",
                fontSize: "15px",
                fontWeight: 600,
              }}
            >
              시작
            </button>
          </div>
        </div>

        <p style={{ textAlign: "center", marginTop: "32px", fontSize: "12px", color: "#a8a29e" }}>
          영어 구동사 {PHRASAL_VERBS.length}개 · 동사별 그룹핑
        </p>
      </div>

      <style>{`
        .display-font { font-family: ui-serif, Georgia, 'Times New Roman', serif; }
      `}</style>
    </div>
  );
}

function MainApp({ profile, onChangeProfile }) {
  const [mode, setMode] = useState("browse");
  const [selectedVerb, setSelectedVerb] = useState("all");
  const [selectedTag, setSelectedTag] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [studyFilter, setStudyFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [progress, setProgress] = useState({});
  const [bookmarks, setBookmarks] = useState({});
  const [shuffled, setShuffled] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState(null);
  const [toast, setToast] = useState(null);

  const progressKey = `phrasal-progress-${profile}`;
  const bookmarksKey = `phrasal-bookmarks-${profile}`;

  // 프로필별 데이터 로드
  useEffect(() => {
    try {
      const p = localStorage.getItem(progressKey);
      const b = localStorage.getItem(bookmarksKey);
      setProgress(p ? JSON.parse(p) : {});
      setBookmarks(b ? JSON.parse(b) : {});
    } catch (e) {}
  }, [profile, progressKey, bookmarksKey]);

  useEffect(() => {
    try { localStorage.setItem(progressKey, JSON.stringify(progress)); } catch (e) {}
  }, [progress, progressKey]);

  useEffect(() => {
    try { localStorage.setItem(bookmarksKey, JSON.stringify(bookmarks)); } catch (e) {}
  }, [bookmarks, bookmarksKey]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  // 진도 백업 (JSON 다운로드)
  const exportProgress = () => {
    const data = {
      version: 1,
      exportedAt: new Date().toISOString(),
      progress,
      bookmarks,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `phrasal-verbs-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("진도 파일로 저장됨");
  };

  // 진도 불러오기 (JSON 업로드)
  const importProgress = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (data.progress) setProgress(data.progress);
        if (data.bookmarks) setBookmarks(data.bookmarks);
        showToast("진도 불러오기 완료");
      } catch (err) {
        showToast("파일을 읽을 수 없어요");
      }
    };
    reader.readAsText(file);
    e.target.value = ""; // 같은 파일 다시 선택 가능하도록
  };

  const filtered = useMemo(() => {
    const result = PHRASAL_VERBS.filter((p) => {
      if (selectedVerb !== "all" && p.verb !== selectedVerb) return false;
      if (selectedTag !== "all" && !p.tag.includes(selectedTag)) return false;
      if (selectedLevel !== "all" && p.level !== Number(selectedLevel)) return false;

      if (studyFilter === "unseen" && progress[p.id]) return false;
      if (studyFilter === "review" && progress[p.id] !== "review") return false;
      if (studyFilter === "known" && progress[p.id] !== "known") return false;
      if (studyFilter === "bookmark" && !bookmarks[p.id]) return false;

      if (search) {
        const s = search.toLowerCase();
        return (
          p.phrase.toLowerCase().includes(s) ||
          p.kr.includes(search) ||
          p.ex.toLowerCase().includes(s)
        );
      }
      return true;
    });
    if (shuffled) {
      const arr = [...result];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }
    return result;
  }, [selectedVerb, selectedTag, selectedLevel, search, shuffled, studyFilter, progress, bookmarks]);

  const stats = useMemo(() => {
    const total = PHRASAL_VERBS.length;
    const known = Object.values(progress).filter((v) => v === "known").length;
    const review = Object.values(progress).filter((v) => v === "review").length;
    return { total, known, review, unseen: total - known - review };
  }, [progress]);

  const speak = (text) => {
    try {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "en-US";
        u.rate = 0.9;
        window.speechSynthesis.speak(u);
      }
    } catch (e) {
      // ignore
    }
  };

  const toggleBookmark = (id) => setBookmarks((b) => ({ ...b, [id]: !b[id] }));
  const markCard = (id, status) => {
    setProgress((p) => {
      const next = { ...p };
      if (next[id] === status) {
        // 같은 상태 다시 누르면 해제
        delete next[id];
      } else {
        next[id] = status;
      }
      return next;
    });
  };

  const flashCards = filtered;
  const safeIdx = flashCards.length > 0 ? cardIdx % flashCards.length : 0;
  const currentCard = flashCards[safeIdx];

  const nextCard = () => {
    setShowAnswer(false);
    if (flashCards.length > 0) setCardIdx((i) => (i + 1) % flashCards.length);
  };
  const prevCard = () => {
    setShowAnswer(false);
    if (flashCards.length > 0) setCardIdx((i) => (i - 1 + flashCards.length) % flashCards.length);
  };

  useEffect(() => {
    setCardIdx(0);
  }, [selectedVerb, selectedTag, selectedLevel, search, shuffled, studyFilter]);

  return (
    <div
      className="min-h-screen w-full"
      style={{
        fontFamily:
          "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        background: "linear-gradient(180deg, #faf7f2 0%, #f0ebe0 100%)",
        color: "#2a2419",
      }}
    >
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.4s ease-out; }
        .grain-bg {
          background-image:
            radial-gradient(circle at 20% 30%, rgba(180, 140, 90, 0.06) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(120, 100, 80, 0.05) 0%, transparent 40%);
        }
        .card-shadow { box-shadow: 0 1px 0 rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.03), 0 8px 24px rgba(80, 60, 30, 0.06); }
        .card-shadow-deep { box-shadow: 0 1px 0 rgba(0,0,0,0.04), 0 4px 8px rgba(0,0,0,0.04), 0 24px 48px rgba(80, 60, 30, 0.12); }
        .ink-underline {
          background-image: linear-gradient(180deg, transparent 65%, #d4a574 65%, #d4a574 90%, transparent 90%);
          background-repeat: no-repeat;
        }
        .display-font { font-family: ui-serif, Georgia, 'Times New Roman', serif; }
        .mono-font { font-family: ui-monospace, Menlo, Consolas, monospace; }
        .pill { transition: all 0.15s ease; }
        .pill:hover { transform: translateY(-1px); }
        .pill.active { background: #2a2419; color: #faf7f2; border-color: #2a2419; }
      `}</style>

      <div className="grain-bg min-h-screen">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
          <header className="mb-10">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="mono-font text-xs tracking-widest uppercase opacity-60">No. 001</span>
              <span className="h-px flex-1 bg-stone-400/40"></span>
              <button
                onClick={onChangeProfile}
                className="mono-font"
                style={{
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: "#78716c",
                  background: "rgba(255,255,255,0.6)",
                  border: "1px solid rgba(0,0,0,0.08)",
                  borderRadius: "9999px",
                  padding: "4px 12px",
                  cursor: "pointer",
                }}
                title="프로필 전환"
              >
                👤 {profile} ⇄
              </button>
            </div>
            <h1 className="display-font text-5xl sm:text-7xl font-black leading-none tracking-tight mb-3">
              구동사,
              <br />
              <span className="italic font-semibold opacity-80">한 손에 잡히게.</span>
            </h1>
            <p className="text-stone-700 text-base sm:text-lg max-w-2xl leading-relaxed">
              영어 회화 빈출 구동사 <strong>{PHRASAL_VERBS.length}개</strong>를{" "}
              <span className="ink-underline px-1">동사별로 묶어</span> 모았습니다.{" "}
              <span className="text-stone-500 text-sm">진도와 즐겨찾기는 자동 저장돼요.</span>
            </p>
          </header>

          <div className="grid grid-cols-4 gap-3 mb-3">
            <StatCard label="전체" value={stats.total} icon={<BookOpen size={14} />} active={studyFilter === "all"} onClick={() => setStudyFilter("all")} />
            <StatCard label="외움" value={stats.known} icon={<Target size={14} />} accent="#6b8e23" active={studyFilter === "known"} onClick={() => setStudyFilter("known")} />
            <StatCard label="복습" value={stats.review} icon={<RotateCcw size={14} />} accent="#cd7f32" active={studyFilter === "review"} onClick={() => setStudyFilter("review")} />
            <StatCard label="미확인" value={stats.unseen} icon={<Sparkles size={14} />} active={studyFilter === "unseen"} onClick={() => setStudyFilter("unseen")} />
          </div>

          <div className="flex items-center gap-2 mb-8 flex-wrap">
            <button
              onClick={() => setStudyFilter(studyFilter === "bookmark" ? "all" : "bookmark")}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition ${
                studyFilter === "bookmark" ? "bg-amber-700 text-white" : "bg-white text-stone-600 hover:bg-stone-100"
              }`}
              style={{ border: "1px solid rgba(0,0,0,0.08)" }}
            >
              <Bookmark size={11} className="inline mr-1 -mt-0.5" />
              즐겨찾기 ({Object.values(bookmarks).filter(Boolean).length})
            </button>
            {studyFilter !== "all" && (
              <button
                onClick={() => setStudyFilter("all")}
                className="text-xs px-3 py-1.5 rounded-full font-medium bg-stone-100 text-stone-600 hover:bg-stone-200 transition"
              >
                ✕ 학습 필터 해제
              </button>
            )}
            <div className="flex-1"></div>
            <button
              onClick={exportProgress}
              className="text-xs px-3 py-1.5 rounded-full font-medium text-stone-600 hover:bg-stone-100 transition"
              style={{ border: "1px solid rgba(0,0,0,0.08)" }}
              title="진도 파일로 내려받기"
            >
              ⬇ 백업
            </button>
            <label
              className="text-xs px-3 py-1.5 rounded-full font-medium text-stone-600 hover:bg-stone-100 transition cursor-pointer"
              style={{ border: "1px solid rgba(0,0,0,0.08)" }}
              title="진도 파일에서 불러오기"
            >
              ⬆ 복원
              <input type="file" accept="application/json" onChange={importProgress} className="hidden" />
            </label>
            <button
              onClick={() => setConfirmDialog({
                message: "진도를 모두 초기화할까요?",
                detail: "외운/복습 표시가 모두 사라집니다. 즐겨찾기는 유지돼요.",
                onConfirm: () => {
                  setProgress({});
                  showToast("진도가 초기화되었어요");
                }
              })}
              className="text-xs px-3 py-1.5 rounded-full font-medium text-stone-500 hover:text-red-700 hover:bg-red-50 transition"
            >
              <RotateCcw size={11} className="inline mr-1 -mt-0.5" /> 초기화
            </button>
          </div>

          <div className="flex gap-2 mb-6 flex-wrap">
            <button
              onClick={() => setMode("browse")}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                mode === "browse" ? "bg-stone-900 text-stone-50" : "bg-white text-stone-700 hover:bg-stone-100"
              }`}
              style={{ border: "1px solid rgba(0,0,0,0.08)" }}
            >
              <BookOpen size={14} className="inline mr-1.5 -mt-0.5" /> 둘러보기
            </button>
            <button
              onClick={() => setMode("flashcard")}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                mode === "flashcard" ? "bg-stone-900 text-stone-50" : "bg-white text-stone-700 hover:bg-stone-100"
              }`}
              style={{ border: "1px solid rgba(0,0,0,0.08)" }}
            >
              <Zap size={14} className="inline mr-1.5 -mt-0.5" /> 플래시카드
            </button>
            <button
              onClick={() => setShuffled((s) => !s)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                shuffled ? "bg-amber-700 text-white" : "bg-white text-stone-700 hover:bg-stone-100"
              }`}
              style={{ border: "1px solid rgba(0,0,0,0.08)" }}
            >
              <Shuffle size={14} className="inline mr-1.5 -mt-0.5" /> 셔플 {shuffled ? "ON" : "OFF"}
            </button>
          </div>

          <div
            className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 sm:p-5 mb-6 card-shadow"
            style={{ border: "1px solid rgba(0,0,0,0.05)" }}
          >
            <div className="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wider text-stone-500">
              <Filter size={12} /> 필터
            </div>

            <div className="relative mb-4">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="구동사·한국어·예문에서 검색..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-stone-50 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
                style={{ border: "1px solid rgba(0,0,0,0.06)" }}
              />
            </div>

            <div className="mb-3">
              <div className="text-xs text-stone-500 mb-2">동사 (Verb · {VERBS.length}개)</div>
              <div className="flex flex-wrap gap-1.5">
                <Chip active={selectedVerb === "all"} onClick={() => setSelectedVerb("all")}>전체</Chip>
                {VERBS.map((v) => (
                  <Chip key={v} active={selectedVerb === v} onClick={() => setSelectedVerb(v)}>{v}</Chip>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-stone-500 mb-2">상황</div>
                <div className="flex flex-wrap gap-1.5">
                  <Chip active={selectedTag === "all"} onClick={() => setSelectedTag("all")}>전체</Chip>
                  {TAGS.map((t) => (
                    <Chip key={t} active={selectedTag === t} onClick={() => setSelectedTag(t)}>{t}</Chip>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs text-stone-500 mb-2">난이도</div>
                <div className="flex flex-wrap gap-1.5">
                  <Chip active={selectedLevel === "all"} onClick={() => setSelectedLevel("all")}>전체</Chip>
                  <Chip active={selectedLevel === "1"} onClick={() => setSelectedLevel("1")}>★ 기초</Chip>
                  <Chip active={selectedLevel === "2"} onClick={() => setSelectedLevel("2")}>★★ 중급</Chip>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-baseline justify-between mb-4">
            <span className="text-sm text-stone-600">
              <span className="display-font font-bold text-2xl">{filtered.length}</span>
              <span className="ml-1.5">개의 구동사</span>
            </span>
          </div>

          {mode === "browse" ? (
            <BrowseMode
              items={filtered}
              progress={progress}
              bookmarks={bookmarks}
              toggleBookmark={toggleBookmark}
              markCard={markCard}
              speak={speak}
              shuffled={shuffled}
            />
          ) : (
            <FlashcardMode
              card={currentCard}
              total={flashCards.length}
              idx={safeIdx}
              showAnswer={showAnswer}
              setShowAnswer={setShowAnswer}
              next={nextCard}
              prev={prevCard}
              markCard={markCard}
              speak={speak}
              bookmarks={bookmarks}
              toggleBookmark={toggleBookmark}
              progress={progress}
            />
          )}

          <footer className="mt-16 pt-8 text-center" style={{ borderTop: "1px solid rgba(0,0,0,0.08)" }}>
            <p className="text-xs text-stone-500 mono-font tracking-wider">
              MADE FOR FLUENCY · {PHRASAL_VERBS.length} VERBS · {VERBS.length} ROOTS
            </p>
            <p className="text-[10px] text-stone-400 mt-2">
              💡 진도가 자동 저장 안 되는 환경이면 우상단의 ⬇ 백업 버튼으로 파일 저장 후 ⬆ 복원으로 불러올 수 있어요.
            </p>
          </footer>
        </div>
      </div>

      {/* 토스트 알림 */}
      {toast && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 px-5 py-3 rounded-full text-sm font-medium z-50 fade-up"
          style={{
            background: "rgba(42, 36, 25, 0.95)",
            color: "#faf7f2",
            backdropFilter: "blur(8px)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          }}
        >
          {toast}
        </div>
      )}

      {/* 커스텀 확인 다이얼로그 */}
      {confirmDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 fade-up"
          style={{ background: "rgba(42, 36, 25, 0.4)", backdropFilter: "blur(4px)" }}
          onClick={() => setConfirmDialog(null)}
        >
          <div
            className="bg-white rounded-2xl p-6 max-w-sm w-full card-shadow-deep"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="display-font text-xl font-bold mb-2">{confirmDialog.message}</h3>
            {confirmDialog.detail && (
              <p className="text-sm text-stone-600 mb-5 leading-relaxed">{confirmDialog.detail}</p>
            )}
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmDialog(null)}
                className="flex-1 py-2.5 rounded-lg font-medium text-sm text-stone-700 bg-stone-100 hover:bg-stone-200 transition"
              >
                취소
              </button>
              <button
                onClick={() => {
                  confirmDialog.onConfirm();
                  setConfirmDialog(null);
                }}
                className="flex-1 py-2.5 rounded-lg font-medium text-sm text-white transition"
                style={{ background: "#a83232" }}
              >
                초기화
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BrowseMode({ items, progress, bookmarks, toggleBookmark, markCard, speak, shuffled }) {
  const grouped = useMemo(() => {
    if (shuffled) {
      return { "셔플 모드": items };
    }
    const map = {};
    items.forEach((p) => {
      if (!map[p.verb]) map[p.verb] = [];
      map[p.verb].push(p);
    });
    return map;
  }, [items, shuffled]);

  if (items.length === 0) {
    return (
      <div className="text-center py-20 text-stone-400">
        <p className="display-font text-2xl italic mb-2">검색 결과 없음</p>
        <p className="text-sm">필터를 바꿔보세요.</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {Object.entries(grouped).map(([verb, list]) => (
        <section key={verb} className="fade-up">
          <div className="flex items-baseline gap-3 mb-4">
            <h2 className="display-font text-3xl sm:text-4xl font-black tracking-tight">{verb}</h2>
            <span className="mono-font text-xs uppercase tracking-widest text-stone-400">
              {list.length} forms
            </span>
            <span className="h-px flex-1 bg-stone-300/60"></span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {list.map((item) => (
              <PhrasalCard
                key={item.id}
                item={item}
                status={progress[item.id]}
                bookmarked={bookmarks[item.id]}
                onBookmark={() => toggleBookmark(item.id)}
                onMark={(s) => markCard(item.id, s)}
                onSpeak={(t) => speak(t)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function PhrasalCard({ item, status, bookmarked, onBookmark, onMark, onSpeak }) {
  const [expanded, setExpanded] = useState(false);
  const statusColor =
    status === "known" ? "#6b8e23" : status === "review" ? "#cd7f32" : null;

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        padding: "16px",
        border: "1px solid rgba(0,0,0,0.06)",
        borderLeft: statusColor ? `3px solid ${statusColor}` : "1px solid rgba(0,0,0,0.06)",
        boxShadow: "0 1px 0 rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.03), 0 8px 24px rgba(80, 60, 30, 0.06)",
        transition: "all 0.2s ease",
      }}
    >
      {/* 상단 — 클릭하면 expanded 토글 */}
      <div
        onClick={() => setExpanded(!expanded)}
        style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", gap: "8px", marginBottom: "8px" }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap", marginBottom: "4px" }}>
            <h3 className="display-font" style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "-0.01em" }}>
              {item.phrase}
            </h3>
            <span className="mono-font" style={{ fontSize: "11px", color: item.level === 1 ? "#6b8e23" : "#cd7f32" }}>
              {item.level === 1 ? "★" : "★★"}
            </span>
            {status && (
              <span className="mono-font" style={{ fontSize: "10px", color: statusColor, textTransform: "uppercase" }}>
                {status === "known" ? "외움" : "복습"}
              </span>
            )}
          </div>
          <p style={{ color: "#44403c", fontWeight: 500, fontSize: "15px" }}>{item.kr}</p>
        </div>
        <div style={{ display: "flex", gap: "4px", flexShrink: 0 }}>
          <button
            onClick={(e) => { e.stopPropagation(); onSpeak(item.phrase); }}
            style={{ padding: "6px", background: "none", border: "none", cursor: "pointer", color: "#78716c", borderRadius: "6px" }}
            title="발음"
          >
            <Volume2 size={16} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onBookmark(); }}
            style={{ padding: "6px", background: "none", border: "none", cursor: "pointer", color: bookmarked ? "#cd7f32" : "#78716c", borderRadius: "6px" }}
            title="즐겨찾기"
          >
            {bookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
          </button>
        </div>
      </div>

      <div
        onClick={() => setExpanded(!expanded)}
        style={{ cursor: "pointer", fontSize: "12px", color: "#78716c", fontStyle: "italic", marginBottom: "8px", lineHeight: 1.5 }}
      >
        💭 {item.nuance}
      </div>

      {/* 펼치기 토글 버튼 */}
      <button
        onClick={() => setExpanded(!expanded)}
        style={{
          width: "100%",
          padding: "6px",
          background: "rgba(0,0,0,0.03)",
          border: "none",
          borderRadius: "6px",
          fontSize: "11px",
          color: "#78716c",
          cursor: "pointer",
          marginTop: "4px",
        }}
      >
        {expanded ? "▲ 접기" : "▼ 예문 + 외웠어/다시볼래"}
      </button>

      {expanded && (
        <div className="fade-up" style={{ marginTop: "12px", paddingTop: "12px", borderTop: "1px dashed rgba(0,0,0,0.1)" }}>
          <div style={{ background: "#f5f5f4", borderRadius: "8px", padding: "12px", marginBottom: "12px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "4px" }}>
              <span className="mono-font" style={{ fontSize: "11px", color: "#a8a29e", marginTop: "2px", flexShrink: 0 }}>EN</span>
              <span style={{ fontSize: "14px", color: "#292524", lineHeight: 1.6, flex: 1 }}>{item.ex}</span>
              <button
                onClick={() => onSpeak(item.ex)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#a8a29e", padding: 0 }}
              >
                <Volume2 size={12} />
              </button>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
              <span className="mono-font" style={{ fontSize: "11px", color: "#a8a29e", marginTop: "2px", flexShrink: 0 }}>KR</span>
              <span style={{ fontSize: "14px", color: "#57534e", lineHeight: 1.6 }}>{item.exKr}</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: "6px", marginBottom: "12px", flexWrap: "wrap" }}>
            {item.tag.map((t) => (
              <span key={t} style={{ fontSize: "11px", padding: "2px 8px", borderRadius: "9999px", background: "#f5f5f4", color: "#57534e" }}>
                #{t}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={() => onMark("known")}
              style={{
                flex: 1,
                fontSize: "13px",
                padding: "10px",
                borderRadius: "8px",
                fontWeight: 600,
                background: status === "known" ? "#6b8e23" : "rgba(107, 142, 35, 0.1)",
                color: status === "known" ? "#fff" : "#3a4d12",
                border: "1px solid rgba(107, 142, 35, 0.3)",
                cursor: "pointer",
              }}
            >
              ✓ 외웠어
            </button>
            <button
              onClick={() => onMark("review")}
              style={{
                flex: 1,
                fontSize: "13px",
                padding: "10px",
                borderRadius: "8px",
                fontWeight: 600,
                background: status === "review" ? "#cd7f32" : "rgba(205, 127, 50, 0.1)",
                color: status === "review" ? "#fff" : "#7a4a1a",
                border: "1px solid rgba(205, 127, 50, 0.3)",
                cursor: "pointer",
              }}
            >
              ↻ 다시 볼래
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FlashcardMode({ card, total, idx, showAnswer, setShowAnswer, next, prev, markCard, speak, bookmarks, toggleBookmark, progress }) {
  if (!card || total === 0) {
    return (
      <div className="text-center py-20 text-stone-400">
        <p className="display-font text-2xl italic mb-2">카드가 없어요</p>
        <p className="text-sm">필터를 바꿔보세요.</p>
      </div>
    );
  }

  const status = progress[card.id];

  const handleKnown = () => {
    markCard(card.id, "known");
    setShowAnswer(false);
    setTimeout(() => next(), 150);
  };

  const handleReview = () => {
    markCard(card.id, "review");
    setShowAnswer(false);
    setTimeout(() => next(), 150);
  };

  return (
    <div className="fade-up">
      {/* 진도 바 */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-stone-500 mb-1.5 mono-font">
          <span>{idx + 1} / {total}</span>
          <span>{Math.round(((idx + 1) / total) * 100)}%</span>
        </div>
        <div style={{ height: "4px", background: "#e7e5e4", borderRadius: "9999px", overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              width: `${((idx + 1) / total) * 100}%`,
              background: "linear-gradient(90deg, #d4a574, #cd7f32)",
              transition: "width 0.3s ease",
            }}
          />
        </div>
      </div>

      {/* 카드 본체 — 인라인 스타일로 명시적 높이 보장 */}
      <div
        style={{
          background: "#fff",
          borderRadius: "24px",
          padding: "32px 24px",
          minHeight: "440px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          border: "1px solid rgba(0,0,0,0.05)",
          boxShadow: "0 1px 0 rgba(0,0,0,0.04), 0 4px 8px rgba(0,0,0,0.04), 0 24px 48px rgba(80, 60, 30, 0.12)",
          position: "relative",
        }}
      >
        {/* 상단 메타 */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
          <span className="mono-font" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#a8a29e" }}>
            {card.verb} · {card.tag[0]}
          </span>
          <button
            onClick={() => toggleBookmark(card.id)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}
            aria-label="즐겨찾기"
          >
            {bookmarks[card.id] ? (
              <BookmarkCheck size={20} style={{ color: "#cd7f32" }} />
            ) : (
              <Bookmark size={20} style={{ color: "#a8a29e" }} />
            )}
          </button>
        </div>

        {/* 메인 내용 */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", padding: "16px 0" }}>
          <h2 className="display-font" style={{ fontSize: "clamp(36px, 8vw, 64px)", fontWeight: 900, letterSpacing: "-0.02em", marginBottom: "8px", lineHeight: 1.1 }}>
            {card.phrase}
          </h2>

          <button
            onClick={() => speak(card.phrase)}
            style={{
              margin: "0 auto 24px",
              padding: "8px",
              background: "none",
              border: "none",
              cursor: "pointer",
              borderRadius: "9999px",
              color: "#78716c",
            }}
            aria-label="발음 듣기"
          >
            <Volume2 size={20} />
          </button>

          {showAnswer ? (
            <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "center" }}>
              <p
                className="ink-underline"
                style={{ fontSize: "clamp(22px, 4vw, 30px)", fontWeight: 500, padding: "0 8px", display: "inline-block" }}
              >
                {card.kr}
              </p>
              <p style={{ fontSize: "14px", color: "#57534e", fontStyle: "italic", maxWidth: "420px", lineHeight: 1.6 }}>
                💭 {card.nuance}
              </p>
              <div style={{ background: "#f5f5f4", borderRadius: "12px", padding: "16px", maxWidth: "420px", width: "100%", textAlign: "left", marginTop: "8px" }}>
                <p style={{ color: "#292524", marginBottom: "6px", lineHeight: 1.5 }}>{card.ex}</p>
                <p style={{ color: "#78716c", fontSize: "14px", lineHeight: 1.5 }}>{card.exKr}</p>
                <button
                  onClick={() => speak(card.ex)}
                  style={{
                    marginTop: "8px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#a8a29e",
                    fontSize: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: 0,
                  }}
                >
                  <Volume2 size={11} /> 예문 듣기
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowAnswer(true)}
              style={{
                background: "#2a2419",
                color: "#faf7f2",
                padding: "14px 32px",
                borderRadius: "9999px",
                border: "none",
                cursor: "pointer",
                fontSize: "15px",
                fontWeight: 600,
                margin: "0 auto",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <Eye size={16} /> 뜻 보기
            </button>
          )}
        </div>

        {/* 하단 평가 버튼 */}
        {showAnswer && (
          <div className="fade-up" style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
            <button
              onClick={handleReview}
              style={{
                flex: 1,
                padding: "14px",
                borderRadius: "12px",
                fontWeight: 600,
                fontSize: "15px",
                background: status === "review" ? "#cd7f32" : "rgba(205, 127, 50, 0.1)",
                color: status === "review" ? "#fff" : "#cd7f32",
                border: "1px solid rgba(205, 127, 50, 0.3)",
                cursor: "pointer",
              }}
            >
              ↻ 다시 볼래
            </button>
            <button
              onClick={handleKnown}
              style={{
                flex: 1,
                padding: "14px",
                borderRadius: "12px",
                fontWeight: 600,
                fontSize: "15px",
                background: status === "known" ? "#5a7d12" : "#6b8e23",
                color: "#fff",
                border: "none",
                cursor: "pointer",
              }}
            >
              ✓ 외웠어
            </button>
          </div>
        )}
      </div>

      {/* 네비 */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px" }}>
        <button
          onClick={prev}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            padding: "8px 16px",
            borderRadius: "9999px",
            background: "#fff",
            border: "1px solid rgba(0,0,0,0.08)",
            cursor: "pointer",
            fontSize: "14px",
            color: "#44403c",
          }}
        >
          <ChevronLeft size={14} /> 이전
        </button>
        <button
          onClick={() => setShowAnswer(!showAnswer)}
          style={{
            padding: "8px 16px",
            borderRadius: "9999px",
            background: "#fff",
            border: "1px solid rgba(0,0,0,0.08)",
            cursor: "pointer",
            fontSize: "14px",
            color: "#44403c",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          {showAnswer ? (<><EyeOff size={14} /> 가리기</>) : (<><Eye size={14} /> 보기</>)}
        </button>
        <button
          onClick={next}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            padding: "8px 16px",
            borderRadius: "9999px",
            background: "#fff",
            border: "1px solid rgba(0,0,0,0.08)",
            cursor: "pointer",
            fontSize: "14px",
            color: "#44403c",
          }}
        >
          다음 <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, accent, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-left bg-white/60 backdrop-blur-sm rounded-xl px-3 py-2.5 sm:px-4 sm:py-3 transition-all hover:bg-white"
      style={{
        border: active ? `2px solid ${accent || "#2a2419"}` : "1px solid rgba(0,0,0,0.05)",
        cursor: "pointer",
      }}
    >
      <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-stone-500 mb-1 mono-font">
        {icon} {label}
      </div>
      <div className="display-font text-2xl sm:text-3xl font-black tracking-tight" style={{ color: accent || "#2a2419" }}>
        {value}
      </div>
    </button>
  );
}

function Chip({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`pill px-3 py-1 rounded-full text-xs font-medium transition ${
        active ? "active" : "bg-white text-stone-700 hover:bg-stone-50"
      }`}
      style={{
        border: active ? "1px solid #2a2419" : "1px solid rgba(0,0,0,0.08)",
      }}
    >
      {children}
    </button>
  );
}

function IconBtn({ children, onClick, title }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="p-1.5 rounded-md hover:bg-stone-100 text-stone-500 hover:text-stone-800 transition"
    >
      {children}
    </button>
  );
}
