/*
  Illustrative mock of the ShockTalk provider portal. It is drawn from
  placeholder shapes and generic labels (no screenshots, no member names, no
  real data) so it can sit inside a <MacbookFrame> or <WindowFrame>.
*/
export type PortalView =
  | "overview"
  | "branding"
  | "groups"
  | "surveys"
  | "intake"
  | "series"
  | "research";

const NAV = ["Overview", "Clinic", "Groups", "Surveys", "Members"];
/* Generic, fictional sessions for the overview (no programs, nations or people). */
const WEEK: Array<[string, string, string]> = [
  ["Peer support group", "Tue 6:00", "8 of 12 seats"],
  ["Parents group", "Thu 5:30", "Full"],
  ["Youth group", "Sat 11:00", "5 of 10 seats"],
];
const ON: Record<PortalView, string> = {
  overview: "Overview",
  branding: "Clinic",
  groups: "Groups",
  surveys: "Surveys",
  intake: "Members",
  series: "Members",
  research: "Surveys",
};

/* A recurring 1:1 series: generic times only, no client names. */
const SERIES: Array<[string, string]> = [
  ["Tue Jan 5 · 4 PM", "Booked"],
  ["Tue Jan 12 · 4 PM", "Booked"],
  ["Thu Jan 21 · 10 AM", "Rescheduled"],
  ["Tue Jan 26 · 4 PM", "Booked"],
];
/* De-identified responses: "Anonymous" and a day only, the way the portal shows them. */
const ANON: Array<[string, string]> = [
  ["Anonymous", "Jan 4"],
  ["Anonymous", "Jan 4"],
  ["Anonymous", "Jan 6"],
];

function Bars({ widths }: { widths: string[] }) {
  return (
    <>
      {widths.map((w, i) => (
        <div key={i} className="portal__row">
          <span>Q{i + 1}</span>
          <div className="portal__bar">
            <b className={w} />
          </div>
        </div>
      ))}
    </>
  );
}

export function PortalPreview({ view }: { view: PortalView }) {
  return (
    <div className="portal" aria-hidden>
      <div className="portal__nav">
        {NAV.map((item) => (
          <span key={item} data-on={ON[view] === item ? "" : undefined}>
            {item}
          </span>
        ))}
      </div>
      <div className="portal__main">
        {view === "overview" && (
          <>
            <div className="portal__title">Your clinic</div>
            <div className="portal__card">
              <div className="portal__row">
                <div className="portal__logo">Logo</div>
                <div>Your clinic name</div>
              </div>
            </div>
            <div className="portal__card">
              <div className="portal__row">
                <span>Group session</span>
                <span className="portal__pill">Upcoming</span>
              </div>
              <div className="portal__bar">
                <b className="w-3/5" />
              </div>
            </div>
            <div className="portal__card">
              <div className="portal__row">
                <span>Survey responses</span>
                <span className="portal__pill">New</span>
              </div>
              <div className="portal__bar">
                <b className="w-4/5" />
              </div>
            </div>
            <div className="portal__title">This week</div>
            <div className="portal__card">
              {WEEK.map(([group, day, seats]) => (
                <div key={group} className="portal__row portal__row--split">
                  <span>{group}</span>
                  <span className="portal__dim">{day}</span>
                  <span className="portal__pill">{seats}</span>
                </div>
              ))}
            </div>
          </>
        )}
        {view === "branding" && (
          <>
            <div className="portal__title">Clinic branding</div>
            <div className="portal__card">
              <div className="portal__row">
                <div className="portal__logo">Logo</div>
                <span className="portal__btn">Upload logo</span>
              </div>
              <div className="portal__bar">
                <b className="w-2/5" />
              </div>
            </div>
          </>
        )}
        {view === "groups" && (
          <>
            <div className="portal__title">Group sessions</div>
            <div className="portal__card">
              <div className="portal__row">
                <span>Facilitator</span>
                <span className="portal__pill">Edit</span>
              </div>
              <div className="portal__row">
                <span>Co-facilitator</span>
                <span className="portal__pill">Added</span>
              </div>
            </div>
            <div className="portal__card">
              <div className="portal__row">
                <span>Next session</span>
                <span className="portal__btn">Manage</span>
              </div>
            </div>
          </>
        )}
        {view === "surveys" && (
          <>
            <div className="portal__title">Survey responses</div>
            <div className="portal__row">
              <span className="portal__pill">Summary</span>
              <span>Question</span>
              <span>Individual</span>
            </div>
            <div className="portal__card">
              <Bars widths={["w-4/5", "w-3/5", "w-2/3", "w-1/2"]} />
            </div>
          </>
        )}
        {view === "intake" && (
          <>
            <div className="portal__title">Intake</div>
            <div className="portal__card">
              <div className="portal__row">
                <span>Imported response</span>
                <span className="portal__pill">Pre-approved</span>
              </div>
              <div className="portal__row">
                <span>Member signs up with the same email</span>
              </div>
              <div className="portal__row">
                <span>Intake ready</span>
                <span className="portal__pill">Done</span>
              </div>
            </div>
          </>
        )}
        {view === "series" && (
          <>
            <div className="portal__title">Recurring sessions</div>
            <div className="portal__card">
              <div className="portal__row">
                <span className="portal__dim">Repeats</span>
                <span className="portal__pill">Weekly</span>
                <span className="portal__dim">Monthly</span>
              </div>
              <div className="portal__row">
                <span className="portal__dim">Ends</span>
                <span className="portal__pill">After 12 sessions</span>
              </div>
            </div>
            <div className="portal__title">Coming up</div>
            <div className="portal__card">
              {SERIES.map(([when, state]) => (
                <div key={when} className="portal__row portal__row--split">
                  <span>{when}</span>
                  <span className="portal__pill">{state}</span>
                </div>
              ))}
            </div>
          </>
        )}
        {view === "research" && (
          <>
            <div className="portal__title">Survey settings</div>
            <div className="portal__card">
              <div className="portal__row portal__row--split">
                <span>Anonymize responses for research</span>
                <span className="portal__pill">On</span>
              </div>
              <div className="portal__row">
                <span className="portal__dim">
                  Names hidden from hosts and clinic staff
                </span>
              </div>
            </div>
            <div className="portal__title">Responses</div>
            <div className="portal__card">
              {ANON.map(([who, day], i) => (
                <div key={i} className="portal__row portal__row--split">
                  <span>{who}</span>
                  <span className="portal__dim">{day}</span>
                  <span className="portal__pill">Submitted</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
