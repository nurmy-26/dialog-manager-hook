import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

interface DialogStack {
  dialogId: string;
  dialogMode?: string;
  dialogData?: string;
}

const DIALOGS_LIMIT = 3;
const DIALOGS_QUERY = "dialogs";

const parseDialogsString = (dialogsStr: string | null): DialogStack[] => {
  if (!dialogsStr) return [];
  console.log("parseDialogsString", dialogsStr);
    return dialogsStr.split("|").map((item) => {
      const [idAndMode, data] = item.split(":");
      const [dialogId, dialogMode] = idAndMode.split("=");
      return { dialogId, dialogMode, dialogData: data };
    });
}

const stringifyDialogs = (stack: DialogStack[]): string => {
  console.log("stringifyDialogs");
  return stack
    .map(({ dialogId, dialogMode, dialogData }) => {
      let result = dialogId;
      if (dialogMode) result += `=${dialogMode}`;
      if (dialogData) result += `:${dialogData}`;
      return result;
    })
    .join("|");
}

export const useDialogManager = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  // const dialogStack = parseDialogsString(searchParams.get(DIALOGS_QUERY));
  const dialogStack = useMemo(() => {
    return parseDialogsString(searchParams.get(DIALOGS_QUERY)) || [];
  }, [searchParams]);

  const openDialog = (newDialog: DialogStack) => {
    console.log("openDialog");

    let updated = [...dialogStack, newDialog];

    // eсли превысили лимит - удаляем самый старый диалог
    if (updated.length > DIALOGS_LIMIT) {
      updated = updated.slice(updated.length - DIALOGS_LIMIT);
    }

    searchParams.set(DIALOGS_QUERY, stringifyDialogs(updated));
    setSearchParams(searchParams);
  }

  const closeDialog = (dialogId: string) => {
    console.log("closeDialog");

    const updated = dialogStack.filter((d) => d.dialogId !== dialogId);

    if (updated.length > 0) {
      searchParams.set(DIALOGS_QUERY, stringifyDialogs(updated));
    } else {
      searchParams.delete(DIALOGS_QUERY);
    }

    setSearchParams(searchParams);
  }

  const updateDialog = (dialogId: string, updates: Partial<DialogStack>) => {
    console.log("updateDialog");

    const updated = dialogStack.map((d) =>
      d.dialogId === dialogId ? { ...d, ...updates } : d
    );
    searchParams.set(DIALOGS_QUERY, stringifyDialogs(updated));
    setSearchParams(searchParams);
  }

  const closeAllDialogs = () => {
    console.log("closeAllDialogs");

    searchParams.delete(DIALOGS_QUERY);
    setSearchParams(searchParams);
  }

  return {
    dialogStack,
    openDialog,
    closeDialog,
    updateDialog,
    closeAllDialogs,
  };
}
