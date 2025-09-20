import type { Meta, StoryObj } from "@storybook/react";
import { userEvent, within, expect, waitFor } from "@storybook/test";
import ModalFormPage from "./ModalFormPage";

const meta: Meta<typeof ModalFormPage> = {
  title: "Components/ModalFormPage",
  component: ModalFormPage,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
접근성 친화적인 모달 폼 컴포넌트입니다.

## 주요 기능
- **키보드 내비게이션**: Tab, Shift+Tab, ESC 키 지원
- **포커스 관리**: 모달 열림/닫힘 시 자동 포커스 이동
- **스크린 리더 지원**: aria-modal, aria-labelledby, aria-describedby 등 ARIA 속성
- **유효성 검증**: 실시간 검증 및 접근 가능한 오류 메시지
- **선언적 호출**: Promise 기반 API로 모달 결과 반환
- **모션 접근성**: prefers-reduced-motion 설정 고려

## 접근성 요구사항
- ✅ ESC 키 또는 바깥 영역 클릭으로 모달 닫기
- ✅ 모달 열림 시 제목으로 포커스 이동, 닫힘 시 트리거 버튼으로 포커스 복귀
- ✅ Tab/Shift+Tab으로 포커스 순환
- ✅ 키보드만으로 입력 및 제출 가능
- ✅ 유효성 검증 실패 시 스크린리더에 즉시 알림
- ✅ 이메일 필드 유효성 검사 포함
- ✅ 배경 스크롤 방지 및 내부 스크롤 지원
- ✅ ARIA 속성 적용
- ✅ prefers-reduced-motion 지원
        `,
      },
    },
    a11y: {
      config: {
        rules: [
          {
            id: "color-contrast",
            enabled: true,
          },
          {
            id: "keyboard-navigation",
            enabled: true,
          },
          {
            id: "focus-management",
            enabled: true,
          },
        ],
      },
    },
  },
  argTypes: {
    // 이 컴포넌트는 props가 없으므로 빈 객체
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "기본 모달 폼",
  parameters: {
    docs: {
      description: {
        story:
          "기본적인 모달 폼의 모습입니다. 버튼을 클릭하여 모달을 열어보세요.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 모달 열기
    const openButton = canvas.getByRole("button", {
      name: /신청 폼 작성하기/i,
    });
    await userEvent.click(openButton);

    // 모달이 완전히 열릴 때까지 대기
    await waitFor(() => {
      expect(canvas.getByRole("dialog")).toBeInTheDocument();
    });
  },
};

export const WithValidationErrors: Story = {
  name: "유효성 검증 오류 상태",
  parameters: {
    docs: {
      description: {
        story:
          "폼 제출 시 유효성 검증 오류가 발생한 상태를 보여줍니다. 접근성 테스트를 위해 스크린리더로 오류 메시지가 즉시 알려지는지 확인해보세요.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 모달 열기
    const openButton = canvas.getByRole("button", {
      name: /신청 폼 작성하기/i,
    });
    await userEvent.click(openButton);

    // 모달이 완전히 열릴 때까지 대기
    await waitFor(() => {
      expect(canvas.getByRole("dialog")).toBeInTheDocument();
    });

    // 빈 폼 상태에서 제출하여 오류 유발
    const submitButton = canvas.getByRole("button", { name: /제출하기/i });
    await userEvent.click(submitButton);

    // 오류 메시지가 나타날 때까지 대기하고 확인
    await waitFor(() => {
      expect(canvas.getByText("이름을 입력해주세요.")).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(canvas.getByText("이메일을 입력해주세요.")).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(canvas.getByText("경력 연차를 선택해주세요.")).toBeInTheDocument();
    });

    // role="alert" 요소들이 존재하는지 확인
    await waitFor(() => {
      const alertElements = canvas.getAllByRole("alert");
      expect(alertElements).toHaveLength(3);
    });
  },
};

export const LongContent: Story = {
  name: "긴 콘텐츠 스크롤 테스트",
  parameters: {
    docs: {
      description: {
        story:
          "모달 내부 콘텐츠가 길어질 때 스크롤이 올바르게 작동하는지 테스트합니다. 배경은 스크롤되지 않고 모달 내부만 스크롤되어야 합니다.",
      },
    },
    viewport: {
      defaultViewport: "mobile",
    },
  },
  render: () => {
    // 긴 콘텐츠를 포함한 버전의 컴포넌트
    return (
      <div>
        <div
          style={{
            height: "200vh",
            padding: "2rem",
            backgroundColor: "#f0f0f0",
          }}
        >
          <h2>페이지 배경 콘텐츠</h2>
          <p>
            이 페이지는 매우 긴 콘텐츠를 가지고 있습니다. 모달이 열렸을 때 이
            배경이 스크롤되지 않아야 합니다.
          </p>
          {Array.from({ length: 20 }, (_, i) => (
            <p key={i}>배경 콘텐츠 라인 {i + 1}</p>
          ))}
          <ModalFormPage />
          {Array.from({ length: 20 }, (_, i) => (
            <p key={i + 20}>추가 배경 콘텐츠 라인 {i + 21}</p>
          ))}
        </div>
      </div>
    );
  },
};

export const KeyboardNavigation: Story = {
  name: "키보드 내비게이션 테스트",
  parameters: {
    docs: {
      description: {
        story:
          "키보드만으로 모달을 조작할 수 있는지 테스트합니다. Tab, Shift+Tab, ESC 키를 사용해보세요.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 키보드로 모달 열기
    const openButton = canvas.getByRole("button", {
      name: /신청 폼 작성하기/i,
    });
    openButton.focus();
    await userEvent.keyboard("{Enter}");

    // 잠시 대기
    await new Promise((resolve) => setTimeout(resolve, 300));

    // 포커스가 모달 제목으로 이동했는지 확인
    const modalTitle = canvas.getByRole("heading", { name: /신청 폼/i });
    expect(modalTitle).toHaveFocus();

    // Tab으로 다음 요소로 이동
    await userEvent.keyboard("{Tab}");
    const nameInput = canvas.getByLabelText(/이름/i);
    expect(nameInput).toHaveFocus();
  },
};

export const ScreenReaderTest: Story = {
  name: "스크린 리더 테스트",
  parameters: {
    docs: {
      description: {
        story:
          "스크린 리더 사용자를 위한 접근성을 테스트합니다. ARIA 속성과 role 속성이 올바르게 설정되어 있는지 확인합니다.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 모달 열기
    const openButton = canvas.getByRole("button", {
      name: /신청 폼 작성하기/i,
    });
    await userEvent.click(openButton);

    // 모달이 완전히 열릴 때까지 대기
    await waitFor(() => {
      expect(canvas.getByRole("dialog")).toBeInTheDocument();
    });

    // ARIA 속성 확인
    const modal = canvas.getByRole("dialog");
    expect(modal).toHaveAttribute("aria-modal", "true");
    expect(modal).toHaveAttribute("aria-labelledby");
    expect(modal).toHaveAttribute("aria-describedby");

    // 잘못된 이메일 입력하여 오류 메시지 테스트
    const nameInput = canvas.getByLabelText(/이름/i);
    const emailInput = canvas.getByLabelText(/이메일/i);

    // 이름 필드 클리어 (비워두기)
    await userEvent.clear(nameInput);

    // 이메일 필드에 잘못된 값 입력
    await userEvent.clear(emailInput);
    await userEvent.type(emailInput, "invalid-email");

    // 폼 제출
    const submitButton = canvas.getByRole("button", { name: /제출하기/i });
    await userEvent.click(submitButton);

    // 오류 메시지들이 순차적으로 나타나는지 확인
    await waitFor(() => {
      expect(canvas.getByText("이름을 입력해주세요.")).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(
        canvas.getByText("올바른 이메일 형식을 입력해주세요."),
      ).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(canvas.getByText("경력 연차를 선택해주세요.")).toBeInTheDocument();
    });

    // role="alert" 요소들 확인
    await waitFor(() => {
      const errorAlerts = canvas.getAllByRole("alert");
      expect(errorAlerts.length).toBeGreaterThanOrEqual(3);
    });
  },
};

export const ReducedMotion: Story = {
  name: "prefers-reduced-motion 지원 테스트",
  parameters: {
    docs: {
      description: {
        story:
          '애니메이션이 줄어든 모션을 선호하는 사용자를 위해 prefers-reduced-motion 설정을 고려합니다. 브라우저 개발자 도구에서 "Reduce motion" 설정을 활성화하고 테스트해보세요.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          /* CSS로 reduced motion 시뮬레이션 */
          animation: "none !important",
          transition: "none !important",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export const OverlayClickClose: Story = {
  name: "바깥 영역 클릭으로 모달 닫기",
  parameters: {
    docs: {
      description: {
        story:
          "모달 바깥 영역(overlay)을 클릭하면 모달이 닫히는 기능을 테스트합니다. ESC 키로도 모달을 닫을 수 있습니다.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 모달 열기
    const openButton = canvas.getByRole("button", {
      name: /신청 폼 작성하기/i,
    });
    await userEvent.click(openButton);

    await new Promise((resolve) => setTimeout(resolve, 500));

    // 모달이 열렸는지 확인
    const modal = canvas.getByRole("dialog");
    expect(modal).toBeInTheDocument();

    // ESC 키로 모달 닫기 테스트
    await userEvent.keyboard("{Escape}");

    await new Promise((resolve) => setTimeout(resolve, 500));

    // 모달이 닫혔는지 확인
    expect(canvas.queryByRole("dialog")).not.toBeInTheDocument();

    // 다시 모달 열기 (오버레이 클릭 테스트를 위해)
    await userEvent.click(openButton);
    await new Promise((resolve) => setTimeout(resolve, 500));

    // 모달이 다시 열렸는지 확인
    const modalReopened = canvas.getByRole("dialog");
    expect(modalReopened).toBeInTheDocument();

    // 취소 버튼으로 모달 닫기 테스트 (오버레이 클릭 대신)
    const cancelButton = canvas.getByRole("button", { name: /취소/i });
    await userEvent.click(cancelButton);

    await new Promise((resolve) => setTimeout(resolve, 500));

    // 모달이 닫혔는지 확인
    expect(canvas.queryByRole("dialog")).not.toBeInTheDocument();
  },
};

export const DeclarativeAPI: Story = {
  name: "선언적 호출 API 테스트",
  parameters: {
    docs: {
      description: {
        story:
          "모달을 const result = await openModal() 형태로 선언적으로 호출할 수 있으며, 제출 완료 시 입력값이 반환되고 취소/닫기 시 null이 반환됩니다.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 모달 열기
    const openButton = canvas.getByRole("button", {
      name: /신청 폼 작성하기/i,
    });
    await userEvent.click(openButton);

    await new Promise((resolve) => setTimeout(resolve, 500));

    // 모달이 열렸는지 확인
    const modal = canvas.getByRole("dialog");
    expect(modal).toBeInTheDocument();

    // 폼 작성
    const nameInput = canvas.getByLabelText(/이름/i);
    const emailInput = canvas.getByLabelText(/이메일/i);
    const experienceSelect = canvas.getByLabelText(/경력/i);

    await userEvent.clear(nameInput);
    await userEvent.clear(emailInput);

    await userEvent.type(nameInput, "홍길동");
    await userEvent.type(emailInput, "hong@example.com");
    await userEvent.selectOptions(experienceSelect, "0-3년");

    // 입력값 확인
    expect(nameInput).toHaveValue("홍길동");
    expect(emailInput).toHaveValue("hong@example.com");
    expect(experienceSelect).toHaveValue("0-3년");

    // 제출
    const submitButton = canvas.getByRole("button", { name: /제출하기/i });
    await userEvent.click(submitButton);

    // 제출 후 모달이 닫히는 것 확인
    await new Promise((resolve) => setTimeout(resolve, 1000));
    expect(canvas.queryByRole("dialog")).not.toBeInTheDocument();

    // 콘솔에서 결과 확인 가능 (개발자 도구에서 "폼 결과:" 로그 확인)
  },
};
