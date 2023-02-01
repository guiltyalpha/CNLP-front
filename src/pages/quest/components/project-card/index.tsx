import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Image, LabelsGroup, Score, TimeStatus } from "@components";
import { ILoyaltyProject } from "@models";
import { HelperService } from "@services";

import st from "./project-card.module.css";
import {QuestLabelItem} from "@components/quest-label-item";
import {CircleImage} from "@components/UI/circle-image";

type Props = {
  data: ILoyaltyProject;
  changeStatus: boolean;
  setChangeStatus: React.Dispatch<React.SetStateAction<boolean>>;
};

export const ProjectCard = ({ data, changeStatus, setChangeStatus }: Props) => {
  const earnedTokens = useMemo(() => {
    return data.points.earned;
  }, [data]);

    console.log(changeStatus)
    console.log(data)

  return (
    <Link to={`/quest/${data.linkTitle}`} className={st.wrapper}>
          {/*<div className={st.image}>*/}
          {/*    <Image src={data.previewImage} alt={data.projectName} size="55" />*/}
          {/*</div>*/}

          <div className={st.content}>
              <div>
                  <Box className={st.head} mb={0.5}>
                      {data.tasks && <Score letterSpacing label="Tasks" goal={data.tasks.total} />}
                      <TimeStatus
                          dateStart={data.startAt}
                          dateEnd={data.endAt}
                          onComplete={() => {
                              if (setChangeStatus) {
                                  setChangeStatus(!changeStatus);
                              }
                          }}
                          color={'#87F696'}
                      />
                  </Box>

                  <div className={'c-flex c-flex-items-center'}>
                      {
                          data.previewImage && <CircleImage src={data.previewImage} alt={data.projectName}/>
                      }
                      {/*shortDescription*/}
                      <Box ml={1.5}>
                          {data.linkTitle && (
                              <Box
                                  component="p"
                                  className={classnames(
                                      st.title,
                                      "c-font-14-20 c-font-color c-fw-400",
                                  )}
                              >
                                  {data.linkTitle}
                              </Box>
                          )}

                          {data.projectName && (
                              <Box
                                  component="p"
                                  className={classnames(
                                      st.title,
                                      "c-font-20-24 c-font-color c-fw-500",
                                  )}
                              >
                                  {data.projectName}
                              </Box>
                          )}
                      </Box>
                  </div>
              </div>


              <div>
                  <p className={'c-font-14-20 color-w1'}>
                      Total campaign prize-pool
                  </p>

                  <Box mt={1} display={'grid'} gridTemplateColumns={'repeat(3, auto)'} gap={1}>
                      <QuestLabelItem label={'978'} subLabel={'BTC'}/>
                      <QuestLabelItem label={'978'} subLabel={'BTC'}/>
                      <QuestLabelItem label={'978'} subLabel={'BTC'}/>
                  </Box>
              </div>


              {/*{data.taskTypes.length > 0 && (*/}
              {/*    <Box mb={2}>*/}
              {/*        /!*<LabelsGroup labels={data.taskTypes} type="slice" />*!/*/}
              {/*    </Box>*/}
              {/*)}*/}


              {/*<Box className={st["info-item"]}>*/}
              {/*    <p className="c-font-14-18 c-font-color-2">*/}
              {/*        <Trans>Earned Points:</Trans>*/}
              {/*    </p>*/}

              {/*    <div className={st["info-decor"]} />*/}

              {/*    <p className="c-font-28-34 c-font-color c-fw-500 c-nowrap c-text-right">*/}
              {/*        {HelperService.addNumberSeparator(earnedTokens)}*/}
              {/*    </p>*/}
              {/*</Box>*/}

          </div>
    </Link>
  );
};
