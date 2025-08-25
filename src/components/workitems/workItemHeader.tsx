
import * as React from "react";
import { IWorkItemFormNavigationService} from "azure-devops-extension-api/WorkItemTracking";
import * as DevOps from "azure-devops-extension-sdk";
import { IWorkItem } from "../../model/workitem";
import { WorkItemTypeIcon } from "./typeIcon";
import "./workItemHeader.scss";
import { ILocationService } from "azure-devops-extension-api";




export interface IWorkItemHeaderProps {
    workItem: IWorkItem;

}
export const WorkItemHeader: React.FC<IWorkItemHeaderProps> =  (props) => {

    const { workItem: { id, project, title, workItemType, icon, color, parent } } = props;
    const [currentUrl ,setCurrentUrl] = React.useState<string>("#")
    
   React.useEffect(() => {
    getBaseURl()
     },[])

   
    const openWi = async (ev: React.MouseEvent, workItemId?: number) => {
      
        if (!ev.ctrlKey && !ev.metaKey && !ev.altKey && !ev.shiftKey) {
            ev.preventDefault();
            const service = await DevOps.getService<IWorkItemFormNavigationService>("ms.vss-work-web.work-item-form-navigation-service");
            service.openWorkItem(workItemId || id);
        }}


        
 const getBaseURl = async () => {
    const locationService = await DevOps.getService<ILocationService>("ms.vss-features.location-service");
    setCurrentUrl(await locationService.getServiceLocation())
};

const currentCustomUrl = `${currentUrl}/${project}/_workitems/edit/${id}/`
const parentCustomUrl = parent ? `${currentUrl}/${parent.project}/_workitems/edit/${parent.id}/` : "#"

   return (
      <div>
          {parent && (
              <div className="work-item-header work-item-header--parent">
                  <div className="work-item-header--header">
                      <a
                          className="work-item-header--info"
                          href={parentCustomUrl}
                          target="_blank">
                          <div onClick={(ev) => openWi(ev, parent.id)}>
                              <WorkItemTypeIcon icon={parent.icon} color={parent.color} />
                              {parent.workItemType} {parent.id}
                          </div>
                      </a>
                      <div className="work-item-header--title">{parent.title}</div>
                  </div>
              </div>
          )}
          <div className={`work-item-header ${parent ? 'work-item-header--child' : ''}`}>
              <div className="work-item-header--header">
                  <a
                      className="work-item-header--info"
                      href={currentCustomUrl ? currentCustomUrl : "#"}
                      target="_blank">
                      <div onClick={(ev) => openWi(ev)}>
                          <WorkItemTypeIcon icon={icon} color={color} />
                          {workItemType} {id}
                      </div>
                  </a>
                  <div className="work-item-header--title">{title}</div>
              </div>
          </div>
      </div>
  )
}


