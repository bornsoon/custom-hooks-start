import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function Modal({ children, open, className }) {
  const dialog = useRef();

  useEffect(() => {
    const modal = dialog.current;
    // modal 상수에 참조값 저장해놓고 클린업 함수에도 동일한 참조값 가져다 쓰기
    // 상수 지정: 다른 것을 참조하는 오류 방지
    if (open) {
      modal.showModal();
    }

     return () => modal.close();
  }, [open]);

  return createPortal(
    <dialog ref={dialog} className={`modal ${className}`}>
      {children}
    </dialog>,
    document.getElementById("modal")
  );
}
