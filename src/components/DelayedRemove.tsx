
import { useEffect, useState } from "react";

type DelayedRemoveProps = {
  visible: boolean;
  delayTimeMS: number;
  children: React.ReactNode;
}

const DelayedRemove = (props: DelayedRemoveProps) => {
  const [removed, setRemoved] = useState(props.visible);
  const [timeoutHandle, setTimeoutHandle] = useState<number | null>(null);

  useEffect(() => {
    if (timeoutHandle !== null) {
      clearTimeout(timeoutHandle);
    }
    
    if (props.visible) {
      setRemoved(false);
    } else {
      setTimeoutHandle(setTimeout(() => {
        setRemoved(true);
        setTimeoutHandle(null);
      }, props.delayTimeMS));
    }
  }, [props.visible]);

  return removed ? null : props.children;
};

export default DelayedRemove;
