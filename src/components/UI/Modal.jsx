import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function Modal({ children, open, onClose, className }) {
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
    // onClose 속성 추가 -> dialog에서 발생한 close 이벤트(esc키)를 modal 컴포넌트가 처리
    <dialog ref={dialog} className={`modal ${className}`} onClose={onClose}>
      {children}
    </dialog>,
    document.getElementById("modal")
  );
}
